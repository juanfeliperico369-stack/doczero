// Auditoría de seguridad automática de Doc Element (v3.5). Sin dependencias.
//   node tools/seguridad.mjs            → revisa el repositorio y lo compilado en dist/ (compila antes los dos canales)
//   node tools/seguridad.mjs --sin-build → no compila (útil en CI después de build.mjs)
// Termina con código 1 si encuentra un problema. Lo corre la CI en cada push (.github/workflows/pruebas.yml).
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
const ROOT = new URL('..', import.meta.url).pathname;
const E = [], W = [], OK = [];
const rd = p => readFileSync(ROOT + p, 'utf8');
const sha = b => createHash('sha256').update(b).digest('hex');
const git = (...a) => execFileSync('git', a, { cwd: ROOT, encoding: 'utf8' });

if (!process.argv.includes('--sin-build')) {
  execFileSync('node', ['tools/build.mjs'], { cwd: ROOT, stdio: 'ignore' });
  execFileSync('node', ['tools/build.mjs', '--canal', 'tienda'], { cwd: ROOT, stdio: 'ignore' });
}

/* 1. Ningún archivo secreto en el repositorio */
const tracked = git('ls-files').split('\n').filter(Boolean);
const SECRET_FILES = /\.(jks|keystore|p12|pfx|pem|key)$|(^|\/)(\.env(\..*)?|keystore\.properties|local\.properties|claves\.txt|google-services\.json)$/i;
const bad = tracked.filter(f => SECRET_FILES.test(f));
bad.length ? E.push('Archivos secretos en git: ' + bad.join(', ')) : OK.push('Sin llaves ni archivos .env en git (' + tracked.length + ' archivos)');

/* 2. Ningún secreto pegado en el texto */
const PATTERNS = [
  ['llave privada', /-----BEGIN (?:RSA |EC |DSA |OPENSSH |ENCRYPTED )?PRIVATE KEY-----/],
  ['token de GitHub', /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{40,}/],
  ['llave de AWS', /\bAKIA[0-9A-Z]{16}\b/],
  ['llave de Google', /\bAIza[0-9A-Za-z_-]{35}\b/],
  ['llave de Slack', /\bxox[abprs]-[0-9A-Za-z-]{10,}/],
  ['llave de OpenAI/Anthropic', /\bsk-(?:ant-)?[A-Za-z0-9_-]{32,}/],
  ['contraseña de firma escrita', /(?:storePassword|keyPassword|DOC_KEY_PASS)\s*(?:=|:(?![?-]))\s*['"]?(?!['"]?\s*$)(?![$…'"]|\.\.\.|\$\{)[^\s'"]{4,}/]
];
let scanned = 0;
for (const f of tracked) {
  if (/\.(png|jpe?g|woff2?|zip|apk|aab|pdf|ico)$/i.test(f) || !existsSync(ROOT + f)) continue;
  const t = rd(f); scanned++;
  for (const [n, rx] of PATTERNS) { const m = t.match(rx); if (m) E.push(`Posible ${n} en ${f}: «${m[0].slice(0, 24)}…»`); }
}
OK.push('Sin secretos en el texto de ' + scanned + ' archivos');

/* 3. El código del juego no usa funciones peligrosas ni habla con servidores */
const SRC = tracked.filter(f => /^src\/(ui\/)?[^/]+\.js$/.test(f));
for (const f of SRC) {
  const t = rd(f);
  if (/\beval\s*\(|new\s+Function\s*\(|setTimeout\s*\(\s*['"`]/.test(t)) E.push('Código dinámico (eval/Function) en ' + f);
  const urls = (t.match(/https?:\/\/[^\s'"`)<]+/g) || []).filter(u => !/^https?:\/\/(www\.)?(w3\.org|juanfeliperico369-stack\.github\.io)\b/.test(u));
  if (urls.length) W.push(f + ' menciona URL externas (revisar que no se carguen): ' + [...new Set(urls)].slice(0, 3).join(' '));
  if (/\bfetch\s*\(|XMLHttpRequest|sendBeacon|WebSocket\s*\(/.test(t)) E.push('Conexión de red en ' + f + ' (el juego debe funcionar sin internet)');
}
OK.push('Sin eval/Function ni conexiones de red en ' + SRC.length + ' módulos');

/* 4. Librerías de terceros: solo las dos conocidas y sin cambios */
const VENDOR = { 'src/vendor/qrcode.min.js': null, 'src/vendor/jsQR.min.js': null };
const pinFile = 'docs/legal/huellas-vendor.json';
const pins = existsSync(ROOT + pinFile) ? JSON.parse(rd(pinFile)) : {};
for (const f of Object.keys(VENDOR)) {
  const h = sha(readFileSync(ROOT + f));
  if (!pins[f]) W.push('Sin huella guardada para ' + f + ' (sha256 ' + h + ')');
  else if (pins[f] !== h) E.push('La librería ' + f + ' cambió: ' + h + ' ≠ ' + pins[f]);
}
const otherVendor = tracked.filter(f => f.startsWith('src/vendor/') && f.endsWith('.js') && !(f in VENDOR));
if (otherVendor.length) E.push('Librerías nuevas sin revisar: ' + otherVendor.join(', '));
else OK.push('Librerías de terceros fijadas por huella (qrcode-generator MIT, jsQR Apache-2.0)');

/* 5. Lo compilado: CSP estricta y cada <script> con su huella */
for (const [ed, p] of [['Web', 'dist/web/index.html'], ['Tienda', 'dist/web-tienda/index.html']]) {
  if (!existsSync(ROOT + p)) { E.push('Falta ' + p + ': compila primero'); continue; }
  const h = rd(p);
  const csp = (h.match(/http-equiv="Content-Security-Policy" content="([^"]+)"/) || [])[1];
  if (!csp) { E.push(ed + ': sin CSP'); continue; }
  const dir = Object.fromEntries(csp.split(';').map(s => s.trim().split(/\s+/)).map(([k, ...v]) => [k, v]));
  if ((dir['default-src'] || []).join(' ') !== "'none'") E.push(ed + ": default-src debe ser 'none'");
  const ss = dir['script-src'] || [];
  if (ss.some(v => /unsafe|\*|https?:|data:|blob:/.test(v))) E.push(ed + ': script-src permite código no firmado: ' + ss.filter(v => !v.startsWith("'sha256-")).join(' '));
  for (const k of ['object-src', 'frame-src', 'base-uri', 'form-action']) if ((dir[k] || []).join(' ') !== "'none'") E.push(ed + ': ' + k + " debe ser 'none'");
  if ((dir['connect-src'] || []).some(v => /https?:|\*|wss?:/.test(v))) E.push(ed + ': connect-src permite servidores externos');
  const scripts = [...h.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => "'sha256-" + createHash('sha256').update(m[1], 'utf8').digest('base64') + "'");
  const miss = scripts.filter(s => !ss.includes(s));
  if (miss.length) E.push(ed + ': ' + miss.length + ' scripts sin huella en la CSP');
  if (ss.includes("'self'")) { /* solo la página web: los idiomas van en archivos del mismo sitio, con huella en el nombre y nada más que datos */
    const D = p.replace('index.html', 'idiomas/'), fs = existsSync(ROOT + D) ? readdirSync(ROOT + D) : []; const mal = fs.filter(f => { const t = rd(D + f); return f.slice(3, 15) !== createHash('sha256').update(t).digest('hex').slice(0, 12) || !/^Object\.assign\(window\.DE_IDIOMAS,\{("[a-z]{2}":"[A-Za-z0-9+/=]*",?)+\}\);\n$/.test(t); });
    if (!fs.length || mal.length) E.push(ed + ': archivos de idioma con algo más que datos: ' + mal.join(' ')); else OK.push(ed + ': ' + fs.length + ' archivos de idioma, solo datos y con su huella');
  }
  if (/<script[^>]+src=(?!"' ?\+)|<iframe|<object|<embed/i.test(h)) E.push(ed + ': carga scripts o marcos externos');
  if (!/name="referrer" content="no-referrer"/.test(h)) W.push(ed + ': sin política de referrer');
  OK.push(`${ed}: CSP estricta, ${scripts.length} scripts firmados por SHA-256, sin recursos externos`);
  const sw = p.replace('index.html', 'sw.js');
  if (existsSync(ROOT + sw)) { const s = rd(sw); if (!/origin/.test(s) || !/GET/.test(s)) W.push(ed + ': el service worker no filtra por origen y método'); else OK.push(ed + ': service worker solo GET del mismo origen'); }
}

/* 6. Android: el parche endurece el manifiesto */
const patch = rd('tools/apk_patch.py');
for (const [n, rx] of [['sin tráfico sin cifrar', /usesCleartextTraffic="false"|cleartextTrafficPermitted="false"/], ['sin copias de seguridad', /allowBackup="false"/], ['reglas de extracción', /dataExtractionRules/]])
  rx.test(patch) ? OK.push('Android: ' + n) : E.push('Android: falta ' + n);

/* 7. .gitignore protege las llaves */
const gi = rd('.gitignore');
['*.jks', '*.keystore', '.env', 'keystore.properties'].forEach(p => { if (!gi.includes(p)) E.push('.gitignore no bloquea ' + p); });

console.log('Auditoría de seguridad · Doc Element');
OK.forEach(s => console.log('  ✓ ' + s));
W.forEach(s => console.log('  ⚠ ' + s));
E.forEach(s => console.log('  ✕ ' + s));
console.log(E.length ? `RESULTADO: ${E.length} problemas` : `RESULTADO: OK, 0 problemas · ${W.length} avisos`);
process.exit(E.length ? 1 : 0);
