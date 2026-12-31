// Empaqueta Doc Element para Windows, Mac y Linux con Electron (sin internet, sin permisos, ventana aislada).
//   node tools/pc.mjs [pc|premium] [win|mac|macintel|linux …]   (sin plataformas: todas)
//   pc      = descarga gratis de la página oficial · premium = para Steam, Epic, Microsoft Store y Amazon
// PC_SIN_COMPILAR=1 reutiliza dist/web-<canal> (para empaquetar varias plataformas a la vez).
// Salida: dist/pc/DocElement-<versión>-<plataforma>.zip y .sha256. Los ejecutables no van firmados: la firma la pone el autor.
import { execFileSync as run } from 'node:child_process';
import { existsSync, mkdirSync, rmSync, cpSync, writeFileSync, readFileSync, renameSync, readdirSync, statSync, createReadStream } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const ROOT = fileURLToPath(new URL('..', import.meta.url)), EV = process.env.ELECTRON_VERSION || '38.2.0';
const args = process.argv.slice(2), canal = args[0] === 'premium' ? 'premium' : 'pc', want = args.filter(a => ['win', 'mac', 'macintel', 'linux'].includes(a));
const VER = readFileSync(ROOT + 'src/data.js', 'utf8').match(/VERSION: '([^']+)'/)[1];
const W = ROOT + 'dist/pc-work/', OUT = ROOT + 'dist/pc/'; mkdirSync(W, { recursive: true }); mkdirSync(OUT, { recursive: true });
if (!process.env.PC_SIN_COMPILAR) run('node', [ROOT + 'tools/build.mjs', '--canal', canal], { stdio: 'inherit' });
const MAIN = `// Ventana de Doc Element: el juego es local, no se abre ninguna otra página dentro y los enlaces salen al navegador.
const { app, BrowserWindow, shell, session, Menu, ipcMain, screen } = require('electron'); const path = require('path');
const HOME = 'file://' + path.join(__dirname, 'web', 'index.html').split(path.sep).join('/');
app.whenReady().then(() => {
  Menu.setApplicationMenu(null);
  session.defaultSession.setPermissionRequestHandler((w, p, cb) => cb(['media', 'fullscreen', 'clipboard-sanitized-write'].includes(p)));
  const w = new BrowserWindow({ width: 1280, height: 760, minWidth: 800, minHeight: 480, backgroundColor: '#0a0d26', title: 'Doc Element', icon: path.join(__dirname, 'icon.png'), webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true, preload: path.join(__dirname, 'preload.js') } });
  /* La Órbita: ventana delgada sobre la barra de tareas; la principal se minimiza y recibe la partida al volver */
  let bar = null;
  ipcMain.on('barra', e => { if (e.sender !== w.webContents || bar) return; const a = screen.getPrimaryDisplay().workArea, W = Math.min(760, a.width - 16), H = 84;
    bar = new BrowserWindow({ width: W, height: H, x: a.x + a.width - W - 8, y: a.y + a.height - H - 4, frame: false, alwaysOnTop: true, resizable: true, minHeight: 64, maxHeight: 160, minWidth: 420, skipTaskbar: false, backgroundColor: '#0b0f2a', title: 'Doc Element · La Órbita', icon: path.join(__dirname, 'icon.png'), webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true, preload: path.join(__dirname, 'preload.js') } });
    bar.setAlwaysOnTop(true, 'floating'); bar.webContents.setWindowOpenHandler(() => ({ action: 'deny' })); bar.webContents.on('will-navigate', ev => ev.preventDefault());
    bar.loadFile(path.join(__dirname, 'web', 'index.html'), { search: 'barra=1' }); w.minimize();
    bar.on('closed', () => { bar = null; if (!w.isDestroyed()) { w.restore(); w.webContents.executeJavaScript('DE.orbita && DE.orbita.sync()').catch(() => { }); } }); });
  ipcMain.on('barra-fin', e => { if (bar && e.sender === bar.webContents) bar.close(); });
  w.webContents.setWindowOpenHandler(({ url }) => { if (/^https:\\/\\//.test(url)) shell.openExternal(url); return { action: 'deny' }; });
  w.webContents.on('will-navigate', e => e.preventDefault());
  w.webContents.on('before-input-event', (e, k) => { if (k.type === 'keyDown' && k.key === 'F11') w.setFullScreen(!w.isFullScreen()); });
  w.loadFile(path.join(__dirname, 'web', 'index.html'));
  if (process.argv.includes('--prueba')) w.webContents.once('did-finish-load', async () => { try { console.log('PRUEBA', await w.webContents.executeJavaScript('DE.CFG.VERSION + " " + LEVELS.length + " " + !!document.getElementById("cover")')); } catch (e) { console.log('ERROR', e.message); } app.quit(); });
});
app.on('window-all-closed', () => app.quit());
`;
const P = { win: ['win32-x64', 'Windows'], mac: ['darwin-arm64', 'Mac-Apple'], macintel: ['darwin-x64', 'Mac-Intel'], linux: ['linux-x64', 'Linux'] };
const app = dir => { mkdirSync(dir, { recursive: true }); cpSync(ROOT + 'dist/web-' + canal, dir + '/web', { recursive: true }); ['sw.js', '.nojekyll'].forEach(f => rmSync(dir + '/web/' + f, { force: true })); cpSync(ROOT + 'assets/icon-512.png', dir + '/icon.png'); writeFileSync(dir + '/main.js', MAIN); writeFileSync(dir + '/preload.js', "// Solo dos mensajes: abrir y cerrar La Órbita. El juego no recibe nada más de Node.\nconst { contextBridge, ipcRenderer } = require('electron');\ncontextBridge.exposeInMainWorld('docPC', { barra: () => ipcRenderer.send('barra'), cerrar: () => ipcRenderer.send('barra-fin') });\n"); writeFileSync(dir + '/package.json', JSON.stringify({ name: 'doc-element', productName: 'Doc Element', version: VER, main: 'main.js' })); };
const locales = d => { if (existsSync(d)) readdirSync(d).forEach(f => { if (!/^(es|es-419|en-US)\.pak$/.test(f)) rmSync(d + '/' + f); }); };
/* .icns y .ico a partir de los PNG */
const png = f => readFileSync(ROOT + 'assets/' + f);
const icns = () => { const it = [['ic09', png('icon-512.png')]], len = it.reduce((a, [, b]) => a + b.length + 8, 8), h = (t, n) => { const b = Buffer.alloc(8); b.write(t, 0, 'latin1'); b.writeUInt32BE(n, 4); return b; }; return Buffer.concat([h('icns', len), ...it.flatMap(([t, b]) => [h(t, b.length + 8), b])]); };
for (const k of want.length ? want : Object.keys(P)) {
  const [plat, label] = P[k], zip = W + `electron-v${EV}-${plat}.zip`, D = W + k, NAME = `DocElement-${canal === 'premium' ? 'premium-' : ''}v${VER}-${label}`;
  if (!existsSync(zip)) run('curl', ['-fsSL', '-m', '280', '-o', zip, `https://github.com/electron/electron/releases/download/v${EV}/electron-v${EV}-${plat}.zip`]);
  /* huella oficial de Electron */
  const sums = W + `SHASUMS-${EV}.txt`; if (!existsSync(sums)) run('curl', ['-fsSL', '-m', '60', '-o', sums, `https://github.com/electron/electron/releases/download/v${EV}/SHASUMS256.txt`]);
  const h = createHash('sha256').update(readFileSync(zip)).digest('hex'); if (!readFileSync(sums, 'utf8').includes(h)) throw new Error('La huella de Electron no coincide: ' + plat);
  rmSync(D, { recursive: true, force: true }); mkdirSync(D + '/Doc Element', { recursive: true }); run('unzip', ['-q', zip, '-d', D + '/Doc Element']); const B = D + '/Doc Element';
  if (k === 'win') {
    app(B + '/resources/app'); rmSync(B + '/resources/default_app.asar', { force: true }); locales(B + '/locales'); renameSync(B + '/electron.exe', B + '/DocElement.exe');
    try { const R = createRequire(W + 'x.js')('resedit'), PE = createRequire(W + 'x.js')('pe-library'); const exe = PE.NtExecutable.from(readFileSync(B + '/DocElement.exe')), res = PE.NtExecutableResource.from(exe); const ico = Buffer.alloc(22), im = png('icon-192.png'); ico.writeUInt16LE(1, 2); ico.writeUInt16LE(1, 4); ico[6] = 192; ico[7] = 192; ico.writeUInt16LE(1, 10); ico.writeUInt16LE(32, 12); ico.writeUInt32LE(im.length, 14); ico.writeUInt32LE(22, 18); const f = R.Data.IconFile.from(Buffer.concat([ico, im])); const g = R.Resource.IconGroupEntry.fromEntries(res.entries); R.Resource.IconGroupEntry.replaceIconsForResource(res.entries, g[0].id, g[0].lang, f.icons.map(i => i.data)); const v = R.Resource.VersionInfo.fromEntries(res.entries)[0]; const [a, b, c] = VER.split('.').map(Number); v.setFileVersion(a, b, c, 0); v.setProductVersion(a, b, c, 0); v.getAllLanguagesForStringValues().forEach(l => v.setStringValues(l, { FileDescription: 'Doc Element', ProductName: 'Doc Element', CompanyName: 'Infinite Tree', LegalCopyright: '© 2026 One Zero · Infinite Tree', OriginalFilename: 'DocElement.exe', InternalName: 'DocElement' })); v.outputToResourceEntries(res.entries); res.outputResource(exe); writeFileSync(B + '/DocElement.exe', Buffer.from(exe.generate())); } catch (e) { console.log('  sin ícono propio en el .exe:', e.message); }
  } else if (k === 'linux') {
    app(B + '/resources/app'); rmSync(B + '/resources/default_app.asar', { force: true }); locales(B + '/locales'); renameSync(B + '/electron', B + '/DocElement');
    writeFileSync(B + '/jugar.sh', '#!/bin/sh\n# Abre Doc Element. Si tu sistema no permite el aislamiento de Chromium para programas descargados, se usa el modo compatible.\ncd "$(dirname "$0")"\nif [ "$(cat /proc/sys/kernel/apparmor_restrict_unprivileged_userns 2>/dev/null)" = "1" ]; then exec ./DocElement --no-sandbox "$@"; fi\nexec ./DocElement "$@"\n'); run('chmod', ['755', B + '/jugar.sh']);
  } else {
    const A = B + '/Doc Element.app'; renameSync(B + '/Electron.app', A); const C = A + '/Contents'; app(C + '/Resources/app'); rmSync(C + '/Resources/default_app.asar', { force: true }); writeFileSync(C + '/Resources/electron.icns', icns());
    let pl = readFileSync(C + '/Info.plist', 'utf8'); const set = (key, v) => { pl = pl.replace(new RegExp(`(<key>${key}</key>\\s*<string>)[^<]*`), '$1' + v); }; set('CFBundleDisplayName', 'Doc Element'); set('CFBundleName', 'Doc Element'); set('CFBundleIdentifier', 'com.infinitetree.docelement'); set('CFBundleShortVersionString', VER); set('CFBundleVersion', VER); writeFileSync(C + '/Info.plist', pl);
    readdirSync(C + '/Resources').filter(f => f.endsWith('.lproj') && !/^(es|es_419|en)\.lproj$/.test(f)).forEach(f => rmSync(C + '/Resources/' + f, { recursive: true }));
    const rc = process.env.RCODESIGN; if (rc) run(rc, ['sign', A], { stdio: 'ignore' }); else console.log('  sin firma ad hoc: define RCODESIGN para que abra en Mac con chip Apple');
  }
  writeFileSync(B + '/LEEME.txt', `DOC ELEMENT ${VER}\nOne Zero por Infinite Tree\n\nWindows: abre DocElement.exe. Si aparece SmartScreen: Más información > Ejecutar de todas formas.\nMac: clic derecho en Doc Element > Abrir. Si no abre: Ajustes del Sistema > Privacidad y seguridad > Abrir de todos modos.\nLinux: ejecuta ./jugar.sh\n\nFunciona sin internet. Tu partida queda en tu equipo: guárdala en Ajustes > Exportar.\nElectron y Chromium: ver LICENSE y LICENSES.chromium.html.\n`);
  const o = OUT + NAME + '.zip'; rmSync(o, { force: true }); run('zip', ['-q', '-9', '-r', '-y', o, 'Doc Element'], { cwd: D });
  const s = createHash('sha256').update(readFileSync(o)).digest('hex'); writeFileSync(o + '.sha256', s + '  ' + NAME + '.zip\n'); console.log(NAME + '.zip', (statSync(o).size / 1048576).toFixed(0) + ' MB', s);
}
