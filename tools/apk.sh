#!/usr/bin/env bash
# Genera el APK (y el AAB para Google Play) de Doc Element con Capacitor 7.
# Requiere: Node 20+, JDK 21, Android SDK (platforms;android-35 y build-tools;35.0.0) en ANDROID_HOME.
#
# Uso:
#   bash tools/apk.sh [tienda|web|premium] [debug|release]
#   · tienda (por defecto): gratis por niveles, con versión completa · web: todo abierto (descarga gratis de la página oficial) · premium: pagada, sin anuncios
#   · release necesita la llave de firma FUERA del repositorio, por variables de entorno:
#       DOC_KEYSTORE=/ruta/llave.jks  DOC_KEY_ALIAS=docelement  DOC_KEY_PASS='…'
#     (nunca subas la llave ni la contraseña a GitHub: .gitignore ya bloquea *.jks, *.keystore y keystore.properties)
# Salida: dist/DocElement[-web|-premium]-v<versión>[-debug].apk y, en release, también el .aab
set -euo pipefail
ED="${1:-tienda}"; MODE="${2:-debug}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
export ANDROID_HOME="${ANDROID_HOME:-$HOME/android-sdk}"; export ANDROID_SDK_ROOT="$ANDROID_HOME"
VERSION="$(grep -o "VERSION: '[^']*'" "$ROOT/src/data.js" | cut -d"'" -f2)"
APPID=com.infinitetree.docelement; NAME="Doc Element"; WEB="$ROOT/dist/web"; [ "$ED" = web ] || WEB="$ROOT/dist/web-$ED"
OUT="DocElement-v$VERSION"; [ "$ED" = tienda ] || OUT="DocElement-$ED-v$VERSION"; node "$ROOT/tools/build.mjs" --canal "$ED"
W="${APK_WORK:-$ROOT/dist/apk-work-original}"
if [ ! -d "$W/node_modules/@capacitor/local-notifications" ]; then
  rm -rf "$W"; mkdir -p "$W"; cd "$W"; npm init -y >/dev/null
  npm i --silent --no-audit --no-fund @capacitor/core@7 @capacitor/cli@7 @capacitor/android@7 @capacitor/share@7 @capacitor/local-notifications@7
fi
cd "$W"; rm -rf www android capacitor.config.json capacitor.config.ts; mkdir -p www && cp -r "$WEB/." www/
cat > capacitor.config.json <<JSON
{ "appId": "$APPID", "appName": "$NAME", "webDir": "www",
  "android": { "allowMixedContent": false, "captureInput": false, "webContentsDebuggingEnabled": false },
  "server": { "androidScheme": "https", "cleartext": false } }
JSON
npx cap add android >/dev/null
python3 "$ROOT/tools/apk_patch.py" "$W/android" "$ROOT/assets" "$VERSION" "$ED"
npx cap sync android >/dev/null
cd android
G="--no-daemon -q --max-workers=2 --init-script $ROOT/tools/gradle-mirror.gradle"
# usa el Gradle instalado si existe (evita descargar el wrapper); si no, el wrapper del proyecto
GW=./gradlew; if command -v gradle >/dev/null 2>&1 && [ -z "${DOC_USE_WRAPPER:-}" ]; then GW=gradle; fi
if [ "$MODE" = "release" ]; then
  : "${DOC_KEYSTORE:?Falta DOC_KEYSTORE}"; : "${DOC_KEY_PASS:?Falta DOC_KEY_PASS}"; export DOC_KEY_ALIAS="${DOC_KEY_ALIAS:-docelement}"
  $GW $G assembleRelease bundleRelease
  cp app/build/outputs/apk/release/app-release.apk "$ROOT/dist/$OUT.apk"; cp app/build/outputs/bundle/release/app-release.aab "$ROOT/dist/$OUT.aab"
  "$ANDROID_HOME"/build-tools/35.0.0/apksigner verify --print-certs "$ROOT/dist/$OUT.apk" | head -3
  echo "Listo: dist/$OUT.apk y dist/$OUT.aab (firmados)"
else
  $GW $G assembleDebug
  cp app/build/outputs/apk/debug/app-debug.apk "$ROOT/dist/$OUT-debug.apk"; echo "Listo: dist/$OUT-debug.apk (firma de prueba)"
fi
