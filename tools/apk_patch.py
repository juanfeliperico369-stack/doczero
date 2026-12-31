# Ajusta el proyecto Android de Capacitor: horizontal, cámara (QR del modo LAN), íconos por edición, pantalla de inicio,
# versión, firma de lanzamiento (desde variables de entorno) y endurecimiento de seguridad.
# Uso: python3 tools/apk_patch.py <android> <assets> <versión> [tienda|web|premium]
import sys, os, re, glob
from PIL import Image
android, assets, version = sys.argv[1], sys.argv[2], sys.argv[3]
ed = sys.argv[4] if len(sys.argv) > 4 else 'original'
pre = ''
man = os.path.join(android, 'app/src/main/AndroidManifest.xml'); s = open(man, encoding='utf-8').read()
s = re.sub(r'(<activity\b)', r'\1 android:screenOrientation="sensorLandscape"', s, count=1)
# seguridad: sin copias de la partida por ADB/nube, sin tráfico sin cifrar, configuración de red estricta
s = re.sub(r'android:allowBackup="true"', 'android:allowBackup="false"', s)
if 'android:allowBackup' not in s: s = s.replace('<application', '<application android:allowBackup="false"', 1)
s = s.replace('<application', '<application android:usesCleartextTraffic="false" android:networkSecurityConfig="@xml/network_security_config" android:fullBackupContent="false" android:dataExtractionRules="@xml/data_extraction_rules"', 1)
s = s.replace('</manifest>', '    <uses-permission android:name="android.permission.CAMERA" />\n    <uses-permission android:name="android.permission.POST_NOTIFICATIONS" />\n    <uses-feature android:name="android.hardware.camera" android:required="false" />\n</manifest>')
open(man, 'w', encoding='utf-8').write(s)
res = os.path.join(android, 'app/src/main/res'); xml = os.path.join(res, 'xml'); os.makedirs(xml, exist_ok=True)
open(os.path.join(xml, 'network_security_config.xml'), 'w').write('<?xml version="1.0" encoding="utf-8"?>\n<network-security-config>\n    <base-config cleartextTrafficPermitted="false">\n        <trust-anchors><certificates src="system" /></trust-anchors>\n    </base-config>\n</network-security-config>\n')
open(os.path.join(xml, 'data_extraction_rules.xml'), 'w').write('<?xml version="1.0" encoding="utf-8"?>\n<data-extraction-rules>\n    <cloud-backup><exclude domain="root" /><exclude domain="sharedpref" /><exclude domain="database" /><exclude domain="file" /></cloud-backup>\n    <device-transfer><exclude domain="root" /><exclude domain="sharedpref" /><exclude domain="database" /><exclude domain="file" /></device-transfer>\n</data-extraction-rules>\n')
icon = Image.open(os.path.join(assets, pre + 'icon-512.png')).convert('RGB'); mask = Image.open(os.path.join(assets, pre + 'icon-maskable-512.png')).convert('RGB')
for d, px in {'mdpi': 48, 'hdpi': 72, 'xhdpi': 96, 'xxhdpi': 144, 'xxxhdpi': 192}.items():
    folder = os.path.join(res, 'mipmap-' + d); os.makedirs(folder, exist_ok=True)
    icon.resize((px, px), Image.LANCZOS).save(os.path.join(folder, 'ic_launcher.png'))
    icon.resize((px, px), Image.LANCZOS).save(os.path.join(folder, 'ic_launcher_round.png'))
    fg = int(px * 108 / 48); mask.resize((fg, fg), Image.LANCZOS).save(os.path.join(folder, 'ic_launcher_foreground.png'))
for f in glob.glob(os.path.join(res, 'values*/ic_launcher_background.xml')):
    open(f, 'w').write('<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#ffc93c</color>\n</resources>\n')
for f in glob.glob(os.path.join(res, 'drawable*/splash.png')):
    w, h = Image.open(f).size; im = Image.new('RGB', (w, h), (10, 13, 38)); k = int(min(w, h) * .38)
    im.paste(icon.resize((k, k), Image.LANCZOS), ((w - k) // 2, (h - k) // 2)); im.save(f)
g = os.path.join(android, 'app/build.gradle'); t = open(g, encoding='utf-8').read()
t = re.sub(r'versionName "[^"]*"', 'versionName "%s%s"' % (version, ''), t)
t = re.sub(r'versionCode \d+', 'versionCode %d' % int(version.replace('.', '')), t)
# firma de lanzamiento: la llave y su contraseña llegan por variables de entorno, nunca quedan escritas en el proyecto
sign = '''    signingConfigs {
        release {
            if (System.getenv("DOC_KEYSTORE")) {
                storeFile file(System.getenv("DOC_KEYSTORE"))
                storePassword System.getenv("DOC_KEY_PASS")
                keyAlias System.getenv("DOC_KEY_ALIAS") ?: "docelement"
                keyPassword System.getenv("DOC_KEY_PASS")
            }
        }
    }
'''
t = t.replace('    buildTypes {', sign + '    buildTypes {', 1)
t = re.sub(r'(buildTypes \{\s*release \{)', r'\1\n            if (System.getenv("DOC_KEYSTORE")) signingConfig signingConfigs.release\n            debuggable false', t, count=1)
open(g, 'w', encoding='utf-8').write(t)
print('android parcheado', ed, version)
