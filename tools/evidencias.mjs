// Genera docs/legal/EVIDENCIAS.md: historial de commits y huellas SHA-256 de los archivos publicados (prueba de autoría y fecha).
// Uso: node tools/evidencias.mjs [carpeta-con-entregables]
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync, writeFileSync, statSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
const ROOT = new URL('../', import.meta.url).pathname;
const dir = process.argv[2];
const git = a => execFileSync('git', a, { cwd: ROOT }).toString().trim();
const sha = f => createHash('sha256').update(readFileSync(f)).digest('hex');
let md = `# Evidencias de autoría y fecha · Doc Element\n\n> Generado por \`node tools/evidencias.mjs\` el ${new Date().toISOString().slice(0, 10)}. Repositorio público: https://github.com/juanfeliperico369-stack/doczero\n\n`;
md += `## 1. Historial de versiones (rama principal)\n\n| Commit | Fecha (UTC) | Descripción |\n|---|---|---|\n` + git(['log', '--date=iso-strict', '--format=%h|%ad|%s']).split('\n').reverse().map(l => { const [h, d, ...s] = l.split('|'); return `| \`${h}\` | ${d.replace('T', ' ').slice(0, 19)} | ${s.join('|').replace(/\|/g, '/')} |`; }).join('\n') + '\n\n';
try { md += `## 2. Publicaciones web (rama gh-pages)\n\n| Commit | Fecha (UTC) | Descripción |\n|---|---|---|\n` + git(['log', 'origin/gh-pages', '--date=iso-strict', '--format=%h|%ad|%s']).split('\n').reverse().map(l => { const [h, d, ...s] = l.split('|'); return `| \`${h}\` | ${d.replace('T', ' ').slice(0, 19)} | ${s.join('|')} |`; }).join('\n') + '\n\n'; } catch (e) { }
if (dir && existsSync(dir)) {
  md += `## 3. Huellas SHA-256 de los archivos entregados\n\nPara verificar un archivo: \`sha256sum archivo\` (Linux/Mac) o \`certutil -hashfile archivo SHA256\` (Windows).\n\n| Archivo | Tamaño | SHA-256 |\n|---|---|---|\n`;
  readdirSync(dir).filter(f => !f.startsWith('.') && statSync(dir + '/' + f).isFile()).sort().forEach(f => { md += `| ${f} | ${(statSync(dir + '/' + f).size / 1024).toFixed(0)} KB | \`${sha(dir + '/' + f)}\` |\n`; });
  md += '\n';
}
md += `## 4. Certificados de firma de los APK\n\n| Edición | Titular del certificado | Huella SHA-256 |\n|---|---|---|\n| Original | CN=Doc Element, OU=One Zero, O=Infinite Tree | A3:D8:3A:FA:FE:BC:D9:60:8A:88:14:79:21:7C:B0:84:C9:60:E3:A9:95:BD:D2:25:50:DC:36:AF:AE:60:B1:AA |\n| Lab | CN=Doc Element Lab, OU=One Zero, O=Infinite Tree | D3:9B:AE:B4:A9:CD:62:7D:18:EE:46:F7:92:F5:00:46:EF:AC:F7:98:BE:12:50:9E:5F:88:3C:B5:E7:EE:2F:91 |\n`;
writeFileSync(ROOT + 'docs/legal/EVIDENCIAS.md', md);
console.log('docs/legal/EVIDENCIAS.md listo');
