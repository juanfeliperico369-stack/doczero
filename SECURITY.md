# Seguridad y privacidad · Doc Element

## Versiones con soporte

| Versión | Soporte |
|---|---|
| 4.0.x | ✅ Recibe arreglos de seguridad |
| 3.4.x y anteriores | ❌ Actualiza a la 3.5 |

## Cómo reportar una vulnerabilidad

No abras un *issue* público. Usa **Security → Report a vulnerability** en este repositorio (reporte privado de vulnerabilidades de GitHub, si está activado; si no, escribe al contacto de la página oficial). Responderemos en un máximo de 7 días y publicaremos el arreglo con crédito para quien lo reporte, si lo desea.

## Qué protege el juego (v3.4)

**En el navegador (web y APK)**
- **Política de seguridad de contenido (CSP)** en cada página:
  - El navegador solo ejecuta los scripts del juego: cada uno lleva su huella SHA-256 y cualquier otro código inyectado queda bloqueado.
  - No se cargan recursos de otros sitios.
  - No se permiten formularios, marcos ni plugins.
- **Todo texto dinámico se escapa** antes de mostrarse: nombres, fórmulas y datos de duelos.
- **Las partidas importadas se validan campo por campo** (`sanitize` en `src/engine.js`). Un archivo manipulado no puede inyectar HTML ni romper el juego. Se prueba con un archivo malicioso de ejemplo.
- **Duelos LAN**: los mensajes del rival se leen como JSON y solo se usan números y un nombre de 16 caracteres escapado. La conexión es WebRTC directa y cifrada (DTLS), sin servidor.
- **Service worker**: solo guarda y responde pedidos GET del mismo sitio y de su propia carpeta. Cada edición usa su propia caché.
- **Sin cookies, sin analíticas, sin redes de anuncios conectadas y sin envío de datos.** La partida vive solo en el dispositivo (localStorage). Exportarla es decisión del jugador.

**En Android (APK)**
- Sin tráfico sin cifrar (`usesCleartextTraffic=false` y configuración de red estricta).
- Sin copias automáticas de la partida a la nube ni por ADB (`allowBackup=false` y reglas de extracción).
- Depuración de la WebView desactivada y versión de lanzamiento no depurable.
- Único permiso sensible: **cámara**, opcional, solo para escanear el código QR del duelo LAN.
- Cada edición tiene su propio identificador y su propia firma:
  - Original: `com.infinitetree.docelement`.
  - Lab (retirada en la 4.0): `com.infinitetree.docelement.lab`.

**En el repositorio**
- Las llaves de firma y sus contraseñas **nunca** se suben. `.gitignore` bloquea `*.jks`, `*.keystore`, `*.p12`, `*.pem`, `*.key`, `.env` y `keystore.properties`. La compilación de lanzamiento las lee de variables de entorno (`tools/apk.sh`).
- El escaneo de secretos de GitHub y la protección contra subir secretos están activos.
- **Pendiente de activar por el dueño del repositorio** (la sesión de IA no tiene permiso para cambiar la configuración de GitHub):
  1. **Settings → Branches → Add branch ruleset** (o *Add rule*) para `main` y `gh-pages`: marcar «Block force pushes» y «Restrict deletions».
  2. **Settings → Code security**: activar *Dependabot alerts*, *Private vulnerability reporting* y *Secret scanning → non-provider patterns*.
- No hay datos personales en el código ni en la documentación. Los documentos legales usan campos para rellenar a mano.

## Auditoría automática (v3.5)
- `node tools/seguridad.mjs` revisa: llaves y secretos en git, `eval`/red en el código, huellas de las librerías (`docs/legal/huellas-vendor.json`), CSP de las dos ediciones, service worker y endurecimiento de Android.
- La CI (`.github/workflows/pruebas.yml`) la corre en cada push junto con el bot, con permisos de solo lectura y acciones fijadas por SHA. Dependabot mantiene las acciones al día.

## Buenas prácticas para quien continúe el proyecto

1. Guarda las llaves `.jks` en al menos dos lugares sin conexión, por ejemplo una memoria USB y un gestor de contraseñas. Si se pierden, no podrás actualizar la app publicada con la misma firma.
2. Corre `node tools/bot.mjs 100` antes de publicar. Debe terminar en `RESULTADO: OK, 0 errores`, y eso incluye 0 avisos de la CSP.
3. Si añades un script nuevo, agrégalo a la lista `files` de `tools/build.mjs`: la CSP se recalcula sola.
4. Nunca uses `innerHTML` con datos que vengan de fuera sin pasarlos por `esc()`.
