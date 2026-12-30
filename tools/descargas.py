# Genera la página de descargas (gh-pages/descargas/index.html) con tamaños y huellas SHA-256. Sin scripts: solo HTML.
# Uso: python3 tools/descargas.py <carpeta descargas de gh-pages>
import os, sys, hashlib, html
G = sys.argv[1]
def row(p, label):
    f = os.path.join(G, p); h = hashlib.sha256(open(f, 'rb').read()).hexdigest(); kb = os.path.getsize(f) // 1024
    return f'<tr><td><a href="{html.escape(p)}" download>{html.escape(label)}</a></td><td>{kb:,} KB</td><td><code>{h}</code></td></tr>'.replace(',', '.')
def have(items): return [(p, l) for p, l in items if os.path.exists(os.path.join(G, p))]
R = 'https://github.com/juanfeliperico369-stack/doczero/releases'
import os as _o, sys as _s
_p = _o.path.join(_s.argv[1], '..', 'index.html')
if _o.path.exists(_p) and sum(1 for _ in open(_p, encoding='utf8')) > 3000: _s.exit('✕ La página no está reducida: compila con DEV_MODULES justo antes de publicar (las pruebas la recompilan sin reducir).')
V = '7.1.0'
W = f'DocElement-v{V}.html'
PC = lambda pid, n, pasos: f'<section id="{pid}"><h2>{n}</h2><p><a class="b" href="{W}" download>Descargar el juego (1 archivo)</a></p><p>{pasos}</p><p class="s">También hay un programa con ventana propia (unos 105 MB) en <a href="{R}">la página de versiones</a> cuando el autor lo publica.</p></section>'
anteriores = [(f, f) for f in sorted(os.listdir(G), reverse=True) if f.startswith('DocElement') and f'v{V}' not in f]
tabla = lambda items: '<div class="t"><table><tr><th>Archivo</th><th>Tamaño</th><th>SHA-256</th></tr>' + ''.join(row(p, l) for p, l in have(items)) + '</table></div>'
page = f'''<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src 'self'; base-uri 'none'; form-action 'none'">
<meta name="referrer" content="no-referrer"><title>Descargas · Doc Element</title><link rel="icon" href="../favicon.png">
<style>*{{box-sizing:border-box}}body{{margin:0;background:#0a0d26;color:#e8ecff;font:16px/1.5 system-ui,-apple-system,Segoe UI,Roboto,sans-serif}}main{{max-width:980px;margin:auto;padding:20px 16px 60px}}header{{display:flex;gap:16px;align-items:center;flex-wrap:wrap}}header img{{width:84px;border-radius:20px}}h1{{margin:0;font-size:30px}}h2{{margin:0 0 6px;color:#ffc93c;font-size:22px}}a{{color:#7fe3ff}}
.g{{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr));gap:14px;margin:20px 0}}section{{background:#171c45;border:3px solid #070918;border-radius:18px;padding:16px}}section:target{{border-color:#ffc93c}}.b{{display:inline-block;background:#ffc93c;color:#1a1405;font-weight:800;text-decoration:none;padding:12px 16px;border-radius:14px;border-bottom:4px solid #b9851a}}.s{{font-size:13px;color:#aab3e6;margin-bottom:0}}
.t{{overflow-x:auto}}table{{width:100%;border-collapse:collapse;font-size:14px;margin:8px 0}}td,th{{border-bottom:1px solid #2b3270;padding:7px 8px;text-align:left;vertical-align:top}}code{{font-size:11px;word-break:break-all;color:#aab3e6}}summary{{cursor:pointer;padding:12px 0;font-weight:700}}</style></head><body><main>
<header><img src="../icon-192.png" alt=""><div><h1>Doc Element {V}</h1><div>One Zero por Infinite Tree · <a href="../">Jugar en línea</a></div></div></header>
<p>Gratis, completo y sin internet. Tu partida queda en tu equipo: pásala de uno a otro con Ajustes → Exportar.</p>
<div class="g"><section id="android"><h2>Android</h2><p><a class="b" href="DocElement-v{V}-prueba.apk" download>Descargar APK</a></p><p>Ábrelo y permite instalar apps de este origen si el teléfono lo pide. Lleva firma de prueba: si tienes una versión con otra firma, exporta la partida, desinstálala, instala esta e importa.</p></section>
{PC('windows', 'Windows', 'Ábrelo con doble clic: se juega en Edge o Chrome. Pon pantalla completa con F11.')}
{PC('mac', 'Mac', 'Ábrelo con doble clic: se juega en Safari o Chrome. Pantalla completa: Control + Comando + F.')}
{PC('linux', 'Linux', 'Ábrelo con tu navegador. Pantalla completa con F11.')}
<section id="iphone"><h2>iPhone y iPad</h2><p>Abre <a href="../">el juego</a> en Safari, toca Compartir y luego «Agregar a inicio». Después funciona sin internet.</p></section></div>
<h2>Verificar archivos</h2><p class="s">Compara la huella: <code>sha256sum</code> en Linux, <code>shasum -a 256</code> en Mac, <code>certutil -hashfile archivo SHA256</code> en Windows.</p>{tabla([(f'DocElement-v{V}-prueba.apk', 'Android (APK, firma de prueba)'), (W, 'Juego en un solo archivo HTML')])}
{'<details><summary>Versiones anteriores</summary>' + tabla(anteriores) + '</details>' if anteriores else ''}
<p class="s">© 2026 One Zero · Infinite Tree. Todos los derechos reservados. Uso personal y educativo sin fines de lucro (ver LICENSE en el repositorio).</p></main></body></html>'''
open(os.path.join(G, 'index.html'), 'w', encoding='utf-8').write(page); print('descargas/index.html listo')
