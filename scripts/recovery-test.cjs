// Run npm run package first. Exercise the production bundles in an invisible
// Electron window, with an isolated profile and harmless Node fixtures as PTYs.
const { app, ipcMain, dialog } = require('electron');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const assert = require('node:assert/strict');
const { once } = require('node:events');
const { setTimeout: delay } = require('node:timers/promises');
const pty = require('node-pty');

if (process.platform === 'win32') {
  const native = fs.readFileSync(require.resolve('node-pty/build/Release/conpty.node'));
  assert.ok(!native.includes(Buffer.from('remove_pty_baton(baton->id)', 'utf16le')),
    'Rebuild the patched node-pty with npm run rebuild first');
}
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'conduit-recovery-'));
process.env.CONDUIT_USER_DATA = profile;
app.setPath('userData', profile);
app.setPath('temp', profile);
app.disableHardwareAcceleration();
app.commandLine.appendSwitch('disable-breakpad');
const fixture = path.join(profile, 'fixture.cjs');
fs.writeFileSync(fixture, String.raw`
  process.stdout.write('\x1b]0;Fixture-' + process.pid + '\x07ready\r\n');
  process.stdin.setRawMode(true);
  process.stdin.on('data', data => {
    if (data.toString() === 'q') process.exit(17);
    if (data.toString() === 'x') process.stdout.write('\x1b]0;Fixture-gap\x07');
    process.stdout.write('still here\r\n');
  });
`);
const shells = [];
const spawn = pty.spawn;
pty.spawn = (_file, _args, opts) => {
  const proc = spawn(process.env.npm_node_execpath || 'node.exe', [fixture], opts);
  shells.push(proc);
  return proc;
};
const writes = [];
ipcMain.on('pty:write', (_event, msg) => writes.push(msg));
const exits = [];
let prompts = 0;
dialog.showMessageBox = async () => {
  prompts++;
  return { response: 1 };
};
const fail = (err) => {
  console.error(err);
  for (const proc of shells) { try { proc.write('q'); } catch {} }
  app.exit(1);
};
process.on('uncaughtException', fail);
process.on('unhandledRejection', fail);
setTimeout(() => fail(new Error('recovery test timed out')), 30000);

async function check(win) {
  const wc = win.webContents;
  const js = (s) => wc.executeJavaScript(s);
  const waitFor = async (check, label) => {
    for (let i = 0; i < 100; i++) {
      if (await check()) return;
      await delay(50);
    }
    throw new Error('Timeout: ' + label);
  };
  const ready = (n) => waitFor(async () =>
    (await js("Array.from(document.querySelectorAll('.tab-title'), t => t.textContent)"))
      .filter(t => t.startsWith('Fixture-')).length === n, 'fixture titles ' + n);
  const crash = async () => {
    const gone = once(wc, 'render-process-gone');
    wc.forcefullyCrashRenderer();
    await gone;
  };
  const loaded = () => once(wc, 'did-finish-load');
  wc.on('render-process-gone', (_, info) => exits.push(info.reason));
  await loaded();
  await ready(1);
  await js("document.querySelector('.tab-new').click()");
  await ready(2);
  const active = await js("document.querySelector('.tab.active').title");
  assert.equal(active, 'Fixture-' + shells[1].pid);
  const before = shells.map(p => p.pid);
  const reload = loaded();
  wc.reload();
  await reload;
  await ready(2);
  assert.equal(await js("document.querySelector('.tab.active').title"), active);
  // Simulate an unexpected loss and output produced in the detached interval.
  const restored = loaded();
  await crash();
  shells[0].write('x');
  await restored;
  await ready(2);
  assert.deepEqual(shells.map(p => p.pid), before);
  assert.equal(await js("document.querySelector('.tab.active').title"), active);
  assert.match(await js("document.querySelector('.update-toast').textContent"), /recovered/);
  assert.equal(await js("document.querySelector('.tab').title"), 'Fixture-gap');
  // Windows ConPTY enables focus reports. No commands or old query replies.
  assert.ok(writes.every(({ data }) => /^\x1b\[[IO]$/.test(data)));
  assert.equal(win.isVisible(), false);
  console.log('PASS: reload and renderer loss preserve both PTYs and selected tab', before);
  // The incident also involved loss of the shell. Keep the dead tabs and
  // create one fresh shell, never rerun the previous foreground command.
  const again = loaded();
  await crash();
  shells[0].write('q');
  shells[1].write('q');
  await again;
  await waitFor(() => shells.length === 3, 'fresh shell');
  await ready(1);
  assert.equal(await js("document.querySelectorAll('.tab').length"), 3);
  assert.match(await js("document.querySelector('.update-toast').textContent"), /new shell/);
  console.log('PASS: lost shells are distinguished from a fresh shell');
  // The original failure was classified as clean-exit, unlike Chromium's
  // forced crash above. A live window must recover in either case.
  const last = loaded();
  wc.emit('render-process-gone', {}, { reason: 'clean-exit', exitCode: 0 });
  await last;
  await waitFor(() => js("!!document.querySelector('.xterm')"), 'third restore');
  await crash();
  await waitFor(() => prompts === 1, 'bounded retries');
  assert.equal(exits.length, 4);
  assert.equal(exits[2], 'clean-exit');
  assert.equal(shells.length, 3);
  console.log('PASS: repeated failures stop at the retry prompt', exits);
  const done = new Promise(resolve => shells[2].onExit(resolve));
  shells[2].write('q');
  await done;
  win.destroy();
}
app.on('browser-window-created', (_event, win) => {
  win.show = win.focus = () => {};
  check(win).catch(fail);
});
require('../.vite/build/main.js');
