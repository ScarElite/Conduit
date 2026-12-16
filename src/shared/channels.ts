// Canonical IPC channel names. Imported by both main and preload so the two
// sides can never drift out of sync.

export const IPC = {
  // All pty messages carry a { paneId, ... } payload so one window can run many
  // independent shells (one per tab/pane).
  PTY_START: 'pty:start', // renderer -> main: spawn shell { paneId, cols, rows }
  PTY_DATA: 'pty:data', // main -> renderer: shell output { paneId, data }
  PTY_EXIT: 'pty:exit', // main -> renderer: shell exited { paneId, code }
  PTY_WRITE: 'pty:write', // renderer -> main: keystrokes/pasted text { paneId, data }
  PTY_RESIZE: 'pty:resize', // renderer -> main: viewport resized { paneId, cols, rows }
  PTY_KILL: 'pty:kill', // renderer -> main: kill a shell { paneId } (tab closed)
  PTY_LIST: 'pty:list', // invoke -> tabs held by this window
  PTY_ACTIVE: 'pty:active', // renderer -> main: selected tab
  CLIPBOARD_IMAGE: 'clipboard:image', // invoke -> data URL | null
  CLIPBOARD_IMAGE_FILE: 'clipboard:image-file', // invoke -> temp file path | null
  CLIPBOARD_WRITE_TEXT: 'clipboard:write-text', // renderer -> main: copy text to clipboard
  CLIPBOARD_READ_TEXT: 'clipboard:read-text', // invoke -> clipboard text (string)
  OPEN_EXTERNAL: 'shell:open-external', // renderer -> main: open an http(s) URL in the default browser
  DROP_DIR: 'drop:dir', // invoke(paths) -> folder to cd into (Shift+drop) | null
  PICK_FOLDER: 'folder:pick', // invoke -> chosen folder path | null
  APP_VERSION: 'app:version', // invoke -> app version string (e.g. "1.0.7")
  SETTINGS_LOAD: 'settings:load', // invoke -> Settings
  SETTINGS_SAVE: 'settings:save', // invoke(Settings) -> void
  PICK_SOUND: 'sound:pick', // invoke -> data URL | null
  WINDOW_CONTROL: 'window:control', // renderer -> main: minimize/maximize/close
  WINDOW_SET_OPACITY: 'window:set-opacity', // renderer -> main: number
  UPDATE_CHECK: 'update:check', // invoke -> UpdateStatus (also kicks off a live check)
  UPDATE_STATUS: 'update:status', // main -> renderer: UpdateStatus (streamed as it changes)
  UPDATE_RESTART: 'update:restart', // renderer -> main: quit + install the downloaded update
} as const;

export type IpcChannel = (typeof IPC)[keyof typeof IPC];
