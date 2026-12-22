# Genera la página de descargas (gh-pages/descargas/index.html) con tamaños y huellas SHA-256. Sin scripts: solo HTML.
# Uso: python3 tools/descargas.py <carpeta descargas de gh-pages>
import os, sys, hashlib, html
G = sys.argv[1]
def row(p, label):
    f = os.path.join(G, p); h = hashlib.sha256(open(f, 'rb').read()).hexdigest(); kb = os.path.getsize(f) // 1024
    return f'<tr><td><a href="{html.escape(p)}" download>{html.escape(label)}</a></td><td>{kb:,} KB</td><td><code>{h}</code></td></tr>'.replace(',', '.')
def have(items): return [(p, l) for p, l in items if os.path.exists(os.path.join(G, p))]
grupos = [('Doc Element 3.5.0 · edición Original (nueva)', [('DocElement-v3.5.0-debug.apk', 'Android (APK con firma de prueba)'), ('DocElement-v3.5.0.html', 'Juego en un solo archivo HTML'), ('DocElement-v3.5.0-web.zip', 'App web instalable (zip)')]),
          ('Doc Element Lab 3.5.0 · edición Lab (nueva)', [('DocElement-Lab-v3.5.0-debug.apk', 'Android (APK con firma de prueba)'), ('DocElement-Lab-v3.5.0.html', 'Juego en un solo archivo HTML'), ('DocElement-Lab-v3.5.0-web.zip', 'App web instalable (zip)')]),
          ('Doc Element 3.4.0 · edición Original (firmada por el autor)', [('DocElement-v3.4.0.apk', 'Android (APK firmado)'), ('DocElement-v3.4.0.html', 'Juego en un solo archivo HTML'), ('DocElement-v3.4.0-web.zip', 'App web instalable (zip)')]),
          ('Doc Element Lab 3.4.0 · edición Lab (firmada por el autor)', [('DocElement-Lab-v3.4.0.apk', 'Android (APK firmado)'), ('DocElement-Lab-v3.4.0.html', 'Juego en un solo archivo HTML'), ('DocElement-Lab-v3.4.0-web.zip', 'App web instalable (zip)')]),
          ('Doc Element 3.3.0 · versión anterior', [('DocElement-v3.3.0.apk', 'Android (APK firmado)'), ('DocElement-v3.3.0.html', 'Juego en un solo archivo HTML'), ('DocElement-v3.3.0-web.zip', 'App web instalable (zip)')]),
          ('Documentos del proyecto (PDF)', [('documentos/' + f, f.replace('-', ' ').replace('.pdf', '')) for f in sorted(os.listdir(os.path.join(G, 'documentos')))] if os.path.isdir(os.path.join(G, 'documentos')) else [])]
body = ''.join(f'<h2>{html.escape(t)}</h2><table><tr><th>Archivo</th><th>Tamaño</th><th>SHA-256</th></tr>' + ''.join(row(p, l) for p, l in have(items)) + '</table>' for t, items in grupos if have(items))
page = f'''<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src 'self'; base-uri 'none'; form-action 'none'">
<meta name="referrer" content="no-referrer"><title>Descargas · Doc Element</title>
<style>body{{margin:0 auto;background:#000;color:#e9f6ff;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;padding:16px;max-width:980px}}h1{{color:#39c8ff;text-transform:uppercase;letter-spacing:.02em}}h2{{color:#ffc23a;font-size:18px;margin-top:26px}}
table{{width:100%;border-collapse:collapse;font-size:14px}}td,th{{border:1px solid #4d1785;padding:6px 8px;text-align:left;vertical-align:top}}th{{background:#14063a}}a{{color:#2dffb3}}code{{font-size:11px;word-break:break-all;color:#8fb3ff}}.n{{border:2px solid #a42cff;padding:10px 14px;margin:14px 0;background:#0b0418;line-height:1.5}}</style></head><body>
<h1>Descargas · Doc Element</h1><p>One Zero por Infinite Tree · <a href="../">Jugar en línea (Original)</a> · <a href="../lab/">Jugar edición Lab</a></p>
<div class="n"><b>3.5.0 con firma de prueba:</b> si tienes instalada la 3.4 firmada, exporta tu partida (Ajustes → Exportar), desinstálala, instala la 3.5 e importa la partida. Cuando el autor firme la 3.5 con su llave, las actualizaciones vuelven a instalarse encima.<br><b>Android:</b> descarga el APK, ábrelo y permite «instalar apps de origen desconocido» si el teléfono lo pide. La Original y la Lab se pueden instalar juntas.<br><b>¿Tenías un APK de prueba anterior?</b> Exporta tu partida (Ajustes → Exportar), desinstala, instala esta versión e importa la partida.<br><b>Verifica</b> cada archivo con su huella SHA-256 (sha256sum en Linux y Mac; certutil -hashfile archivo SHA256 en Windows).<br>Certificado Original: A3:D8:3A:FA:…:B1:AA · Certificado Lab: D3:9B:AE:B4:…:2F:91</div>
{body}<p style="color:#5d6c9a;font-size:12px;margin-top:24px">© 2026 One Zero · Infinite Tree. Todos los derechos reservados. Uso personal y educativo sin fines de lucro (ver LICENSE en el repositorio).</p></body></html>'''
open(os.path.join(G, 'index.html'), 'w', encoding='utf-8').write(page); print('descargas/index.html listo')
