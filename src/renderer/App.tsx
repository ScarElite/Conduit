import { useEffect, useRef, useState } from 'react';
import { Terminal, type PtyApi, type ConduitCommand } from './Terminal';
import { SettingsPanel } from './SettingsPanel';
import { applyChrome, applyGlow, findTheme, PRESETS } from './themes';
import type { Settings, Theme, UpdateStatus } from '../shared/types';
import { DING_DATA_URL } from './ding-sound';

// Claude Code (and many CLIs) show a braille spinner in the window title while
// working and a non-spinner marker (e.g. ✳) when idle. A spinner -> idle title
// transition is a reliable "task/response finished" signal, independent of focus
// and scoped to this terminal — used to ding when Claude finishes a response.
function isWorkingTitle(t: string): boolean {
  const s = t.replace(/^\s+/, '');
  if (!s) return false;
  const c = s.codePointAt(0) ?? 0;
  return c >= 0x2800 && c <= 0x28ff; // braille pattern block = spinner
}

function uniqueName(base: string, existing: Theme[]): string {
  const names = new Set(existing.map((t) => t.name));
  if (!names.has(base)) return base;
  let i = 2;
  while (names.has(`${base} ${i}`)) i += 1;
  return `${base} ${i}`;
}

let tabCounter = 0;
function makeTabId(): string {
  tabCounter += 1;
  return `tab-${tabCounter}-${Math.random().toString(36).slice(2, 8)}`;
}

// A stable PtyApi for one tab, keyed by its paneId. Each tab owns an independent
// shell in main; the shared onData/onExit streams are filtered to this paneId.
function makePtyApi(paneId: string): PtyApi {
  let started = false;
  return {
    onData: (cb) => window.term.onData((pid, d, replay) => (pid === paneId ? cb(d, replay) : undefined)),
    onExit: (cb) => window.term.onExit((pid, c) => (pid === paneId ? cb(c) : undefined)),
    write: (d) => window.term.write(paneId, d),
    resize: (cols, rows) => {
      if (!started) {
        started = true;
        window.term.start(paneId, cols, rows);
      } else {
        window.term.resize(paneId, cols, rows);
      }
    },
    kill: () => window.term.killPty(paneId),
  };
}

interface Tab {
  id: string;
  title: string;
}

function TitleBar({
  title,
  version,
  updateReadyVersion,
  onRestartToUpdate,
  onToggleSettings,
}: {
  title: string;
  version: string;
  /** Set when a downloaded update is staged — shows the "restart to update" pill. */
  updateReadyVersion: string | null;
  onRestartToUpdate: () => void;
  onToggleSettings: () => void;
}) {
  return (
    <div className="titlebar">
      <div className="titlebar-drag">
        <span className="titlebar-logo">▮</span>
        <span className="titlebar-title">{title || 'Conduit'}</span>
        {version && <span className="titlebar-version">v{version}</span>}
        {updateReadyVersion !== null && (
          <button
            className="titlebar-update"
            title="A new version has been downloaded — click to restart into it (or it applies next launch)"
            onClick={onRestartToUpdate}
          >
            ⟳ {updateReadyVersion ? `v${updateReadyVersion} ready` : 'update ready'} — restart
          </button>
        )}
      </div>
      <div className="titlebar-actions">
        <button className="tb-btn" title="Settings" onClick={onToggleSettings}>
          ⚙
        </button>
        <span className="tb-sep" />
        <button
          className="tb-win"
          title="Minimize"
          onClick={() => window.term.windowControl('minimize')}
        >
          ─
        </button>
        <button
          className="tb-win"
          title="Maximize"
          onClick={() => window.term.windowControl('maximize')}
        >
          ▢
        </button>
        <button
          className="tb-win tb-close"
          title="Close"
          onClick={() => window.term.windowControl('close')}
        >
          ✕
        </button>
      </div>
    </div>
  );
}

function TabStrip({
  tabs,
  activeId,
  onSelect,
  onClose,
  onNew,
}: {
  tabs: Tab[];
  activeId: string;
  onSelect: (id: string) => void;
  onClose: (id: string) => void;
  onNew: () => void;
}) {
  return (
    <div className="tabstrip">
      <div className="tabstrip-tabs">
        {tabs.map((t) => (
          <div
            key={t.id}
            className={`tab${t.id === activeId ? ' active' : ''}`}
            onClick={() => onSelect(t.id)}
            title={t.title || 'Shell'}
          >
            <span className="tab-title">{t.title || 'Shell'}</span>
            <button
              className="tab-close"
              title="Close tab"
              onClick={(e) => {
                e.stopPropagation();
                onClose(t.id);
              }}
            >
              ✕
            </button>
          </div>
        ))}
        <button className="tab-new" title="New tab" onClick={onNew}>
          ＋
        </button>
      </div>
    </div>
  );
}

type Session = Awaited<ReturnType<typeof window.term.listPtys>>;

export function App({ session }: { session: Session }) {
  const [settings, setSettings] = useState<Settings | null>(null);
  const [panelOpen, setPanelOpen] = useState(false);
  const [appVersion, setAppVersion] = useState('');
  const lastDing = useRef(0);

  // ---- tabs (one independent shell per tab) ----
  const [tabs, setTabs] = useState<Tab[]>(() => {
    const ids = [...session.ids];
    if (!session.live) ids.push(makeTabId());
    return ids.map((id) => ({ id, title: 'Shell' }));
  });
  const [activeTabId, setActiveTabId] = useState(
    session.live ? session.activeId ?? '' : tabs[tabs.length - 1].id,
  );
  // Stable PtyApi per tab id (created lazily, reaped when the tab closes).
  const ptyApisRef = useRef(new Map<string, PtyApi>());
  // Per-tab "was the shell working?" for the spinner -> idle completion ding.
  const wasWorkingRef = useRef(new Map<string, boolean>());

  // Load persisted settings before first paint of the chrome.
  useEffect(() => {
    window.term.loadSettings().then(setSettings);
    window.term.getAppVersion().then(setAppVersion);
  }, []);

  // ---- app updates. Main's auto-updater streams its state; the UI stays quiet
  // for background activity (a staged update just shows the title-bar pill and
  // applies next launch) but narrates every phase after an explicit /update —
  // and then restarts into the new version as soon as it's downloaded.
  const [updateStatus, setUpdateStatus] = useState<UpdateStatus | null>(null);
  const [updateToast, setUpdateToast] = useState<string | null>(null);
  const explicitUpdateRef = useRef(false);
  const toastTimerRef = useRef<number | undefined>(undefined);

  function showUpdateToast(msg: string, autoHideMs?: number) {
    window.clearTimeout(toastTimerRef.current);
    setUpdateToast(msg);
    if (autoHideMs) {
      toastTimerRef.current = window.setTimeout(() => setUpdateToast(null), autoHideMs);
    }
  }

  useEffect(() => {
    const off = window.term.onUpdateStatus((s) => {
      setUpdateStatus(s);
      const explicit = explicitUpdateRef.current;
      if (s.phase === 'ready') {
        if (explicit) {
          explicitUpdateRef.current = false;
          showUpdateToast(`Update downloaded${s.version ? ` (v${s.version})` : ''} — restarting…`);
          window.setTimeout(() => window.term.restartToUpdate(), 1200);
        }
        return; // background 'ready' is announced by the title-bar pill
      }
      if (!explicit) return;
      if (s.phase === 'checking') showUpdateToast('Checking for updates…');
      else if (s.phase === 'downloading') showUpdateToast('Update found — downloading…');
      else if (s.phase === 'uptodate') {
        explicitUpdateRef.current = false;
        showUpdateToast("You're on the latest version.", 6000);
      } else if (s.phase === 'error') {
        explicitUpdateRef.current = false;
        showUpdateToast(`Update check failed: ${s.message ?? 'unknown error'}`, 8000);
      }
    });
    // Seed the current state on load (in a packaged app this also doubles as a
    // "check on window open", alongside the updater's own 10-minute timer).
    void window.term.checkForUpdate().then(setUpdateStatus);
    return off;
  }, []);

  function runUpdateCommand() {
    if (updateStatus?.phase === 'ready') {
      showUpdateToast('Update already downloaded — restarting…');
      window.setTimeout(() => window.term.restartToUpdate(), 800);
      return;
    }
    explicitUpdateRef.current = true;
    showUpdateToast('Checking for updates…');
    void window.term.checkForUpdate().then((s) => {
      setUpdateStatus(s);
      if (s.phase === 'unsupported') {
        explicitUpdateRef.current = false;
        showUpdateToast('Dev build — the updater only runs in the installed app.', 6000);
      } else if (s.phase === 'downloading') {
        // A background download was already in flight; narrate it from here.
        showUpdateToast('Update found — downloading…');
      }
    });
  }

  const activeTheme = settings
    ? findTheme(settings.activeTheme, settings.customThemes)
    : PRESETS[0];

  // Layer B: push chrome colors + HUD glow onto the live CSS variables.
  useEffect(() => {
    applyChrome(activeTheme.chrome);
    applyGlow(activeTheme.glowStrength);
  }, [activeTheme]);

  // Window opacity follows the setting.
  useEffect(() => {
    if (settings) window.term.setOpacity(settings.windowOpacity);
  }, [settings?.windowOpacity]);

  // ---- shortcut edits reach shells that are already running ----
  // Main writes the shortcut script on save and the shell re-sources it at each
  // prompt — but a tab sitting at an ALREADY-DRAWN prompt hasn't run that check
  // yet, so a brand-new shortcut would look like it doesn't exist until the next
  // command. On panel close, nudge idle panes to redraw their prompt.
  const [promptRefreshToken, setPromptRefreshToken] = useState(0);
  const shortcutsAtOpenRef = useRef<string | null>(null);
  useEffect(() => {
    if (!settings) return;
    const current = JSON.stringify(settings.shortcuts ?? []);
    if (panelOpen) {
      shortcutsAtOpenRef.current = current;
      return;
    }
    const before = shortcutsAtOpenRef.current;
    shortcutsAtOpenRef.current = null;
    if (before === null || before === current) return;
    // Re-save before nudging: the last keystroke's save may still be in flight,
    // and the shell must not re-read the file before main has rewritten it.
    void window.term.saveSettings(settings).then(() => setPromptRefreshToken((n) => n + 1));
  }, [panelOpen]);

  // Files dropped anywhere OUTSIDE a terminal pane (title bar, tab strip,
  // settings panel) are inert: Chromium's default is to navigate to the dropped
  // file, which would replace the whole UI with it. Main blocks the navigation
  // too, but swallowing it here also stops the "copy" cursor promising a drop
  // that does nothing. Terminal panes stopPropagation their own drags, so those
  // never reach this listener.
  useEffect(() => {
    const swallowDrag = (e: DragEvent) => {
      const dt = e.dataTransfer;
      const hasFiles = !!dt && Array.from(dt.types).includes('Files');
      const target = e.target instanceof Element ? e.target : null;
      // Dragging TEXT into a real text field (a settings input) is a normal
      // edit gesture — leave it alone. Files are always swallowed: dropped on an
      // input, Chromium navigates to them rather than inserting anything.
      if (!hasFiles && target?.closest('input, textarea, [contenteditable="true"]')) return;
      e.preventDefault();
      if (dt) dt.dropEffect = 'none';
    };
    window.addEventListener('dragover', swallowDrag);
    window.addEventListener('drop', swallowDrag);
    return () => {
      window.removeEventListener('dragover', swallowDrag);
      window.removeEventListener('drop', swallowDrag);
    };
  }, []);

  function getPtyApi(id: string): PtyApi {
    let api = ptyApisRef.current.get(id);
    if (!api) {
      api = makePtyApi(id);
      ptyApisRef.current.set(id, api);
    }
    return api;
  }

  function playDing(force = false) {
    const now = Date.now();
    if (!force && now - lastDing.current < 250) return;
    lastDing.current = now;
    const url =
      !settings || settings.dingSound === 'builtin' ? DING_DATA_URL : settings.dingSound;
    try {
      const audio = new Audio(url);
      audio.volume = 0.6;
      void audio.play().catch(() => undefined);
    } catch {
      /* autoplay blocked or bad url */
    }
  }

  function persist(next: Settings) {
    setSettings(next);
    void window.term.saveSettings(next);
  }

  function update(patch: Partial<Settings>) {
    if (!settings) return;
    persist({ ...settings, ...patch });
  }

  // Edit the active theme live. Editing a preset auto-forks a custom copy so
  // presets stay pristine and the edit persists.
  function editTheme(updated: Theme) {
    if (!settings) return;
    const isPreset = PRESETS.some((p) => p.name === settings.activeTheme);
    if (isPreset) {
      const forkName = uniqueName(`${settings.activeTheme} Custom`, settings.customThemes);
      persist({
        ...settings,
        customThemes: [...settings.customThemes, { ...updated, name: forkName }],
        activeTheme: forkName,
      });
    } else {
      persist({
        ...settings,
        customThemes: settings.customThemes.map((t) =>
          t.name === settings.activeTheme ? { ...updated, name: settings.activeTheme } : t,
        ),
      });
    }
  }

  function saveAsTheme(name: string) {
    if (!settings) return;
    const base = findTheme(settings.activeTheme, settings.customThemes);
    const nm = uniqueName(name.trim() || 'My Theme', settings.customThemes);
    persist({
      ...settings,
      customThemes: [...settings.customThemes, { ...base, name: nm }],
      activeTheme: nm,
    });
  }

  function deleteTheme(name: string) {
    if (!settings) return;
    const customThemes = settings.customThemes.filter((t) => t.name !== name);
    const activeThemeName =
      settings.activeTheme === name ? PRESETS[0].name : settings.activeTheme;
    persist({ ...settings, customThemes, activeTheme: activeThemeName });
  }

  // The active tab id, resilient to the initial empty state / a closed active tab.
  const activeId = tabs.some((t) => t.id === activeTabId) ? activeTabId : tabs[0]?.id ?? '';

  useEffect(() => {
    window.term.selectPty(activeId);
  }, [activeId]);

  useEffect(() => {
    if (session.recovering) {
      showUpdateToast(session.live
        ? 'Display recovered. Check each tab for its process status.'
        : 'Display recovered. No shells survived. Opened a new shell.', 10000);
    }
  }, [session]);

  function newTab() {
    const id = makeTabId();
    setTabs((ts) => [...ts, { id, title: 'Shell' }]);
    setActiveTabId(id);
  }

  function closeTab(id: string) {
    window.term.killPty(id);
    ptyApisRef.current.delete(id);
    wasWorkingRef.current.delete(id);
    const idx = tabs.findIndex((t) => t.id === id);
    const next = tabs.filter((t) => t.id !== id);
    if (next.length === 0) {
      // Closing the final tab closes the window (matches browsers / Windows Terminal).
      window.term.windowControl('close');
      return;
    }
    if (id === activeId) {
      setActiveTabId(next[Math.min(idx, next.length - 1)].id);
    }
    setTabs(next);
  }

  function setTabTitle(id: string, title: string) {
    setTabs((ts) => ts.map((t) => (t.id === id ? { ...t, title } : t)));
  }

  if (!settings) {
    return <div className="loading">Loading…</div>;
  }

  // Font zoom is a persisted offset on top of the active theme's size, clamped to
  // a sane range. The terminal emits +/-/reset intents; we own the persistence.
  const FONT_MIN = 6;
  const FONT_MAX = 40;
  const baseFontSize = activeTheme.font.size;
  const fontSizeOffset = settings.fontSizeOffset ?? 0;
  const effectiveFontSize = Math.min(FONT_MAX, Math.max(FONT_MIN, baseFontSize + fontSizeOffset));

  function zoomFont(delta: number) {
    const next = Math.min(
      FONT_MAX - baseFontSize,
      Math.max(FONT_MIN - baseFontSize, fontSizeOffset + delta),
    );
    if (next !== fontSizeOffset) update({ fontSizeOffset: next });
  }

  // Host-level commands for the slash command bar. The terminal adds its own
  // built-ins (e.g. /clear); these are the ones that need App state.
  const themeNames = Array.from(
    new Set([...PRESETS.map((p) => p.name), ...settings.customThemes.map((t) => t.name)]),
  );
  const conduitCommands: ConduitCommand[] = [
    { name: 'new-tab', description: 'Open a new tab', run: () => newTab() },
    { name: 'close-tab', description: 'Close the current tab', run: () => closeTab(activeId) },
    {
      name: 'settings',
      description: 'Open the Conduit settings panel',
      run: () => setPanelOpen(true),
    },
    {
      name: 'update',
      description: 'Check for a new Conduit version and install it',
      run: () => runUpdateCommand(),
    },
    ...themeNames.map((name) => ({
      name: `theme ${name}`,
      description:
        name === settings.activeTheme ? `Theme: ${name} (active)` : `Switch theme to ${name}`,
      run: () => update({ activeTheme: name }),
    })),
  ];

  const windowTitle = tabs.find((t) => t.id === activeId)?.title || 'Conduit';

  return (
    <div className="app">
      <TitleBar
        title={windowTitle}
        version={appVersion}
        updateReadyVersion={
          updateStatus?.phase === 'ready' ? updateStatus.version ?? '' : null
        }
        onRestartToUpdate={() => window.term.restartToUpdate()}
        onToggleSettings={() => setPanelOpen((o) => !o)}
      />
      <TabStrip
        tabs={tabs}
        activeId={activeId}
        onSelect={setActiveTabId}
        onClose={closeTab}
        onNew={newTab}
      />
      <div className="terminal-area">
        {tabs.map((t) => {
          const isActive = t.id === activeId;
          return (
            <div
              key={t.id}
              className="tab-pane"
              style={{ display: isActive ? 'block' : 'none' }}
            >
              <Terminal
                ptyApi={getPtyApi(t.id)}
                active={isActive}
                promptRefreshToken={promptRefreshToken}
                theme={activeTheme.xterm}
                fontFamily={activeTheme.font.family}
                fontSize={effectiveFontSize}
                onZoom={zoomFont}
                onResetZoom={() => update({ fontSizeOffset: 0 })}
                commands={conduitCommands}
                onTitle={(title) => {
                  setTabTitle(t.id, title);
                  // Ding when any tab's foreground app goes spinner -> idle.
                  const working = isWorkingTitle(title);
                  const prev = wasWorkingRef.current.get(t.id) ?? false;
                  if (prev && !working && settings.dingEnabled) playDing();
                  wasWorkingRef.current.set(t.id, working);
                }}
                getClipboardImage={() => window.term.getClipboardImage()}
                saveClipboardImageToFile={() => window.term.saveClipboardImageToFile()}
                copyText={(txt) => window.term.copyText(txt)}
                readClipboardText={() => window.term.readClipboardText()}
                openLink={(url) => window.term.openExternal(url)}
                getFilePath={(file) => window.term.getPathForFile(file)}
                resolveDropDir={(paths) => window.term.resolveDropDir(paths)}
                onCommandFinished={(_exit, durationMs) => {
                  if (settings.dingEnabled && durationMs >= settings.dingThresholdMs) {
                    playDing();
                  }
                }}
                onBell={() => {
                  if (settings.dingEnabled) playDing();
                }}
              />
            </div>
          );
        })}
      </div>
      {updateToast && <div className="update-toast">{updateToast}</div>}
      <SettingsPanel
        open={panelOpen}
        settings={settings}
        activeTheme={activeTheme}
        onClose={() => setPanelOpen(false)}
        onChangeSettings={update}
        onChangeTheme={(name) => update({ activeTheme: name })}
        onEditTheme={editTheme}
        onSaveAsTheme={saveAsTheme}
        onDeleteTheme={deleteTheme}
        onTestSound={() => playDing(true)}
      />
    </div>
  );
}
