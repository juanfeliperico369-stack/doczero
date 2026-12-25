# Avisos de terceros

Doc Element incluye, dentro de su HTML único, los siguientes componentes de terceros. Cada uno conserva su licencia; los textos completos están en `docs/licencias/`.

| Componente | Autor | Licencia | Uso en el juego |
|---|---|---|---|
| Yanone Kaffeesatz | The Yanone Kaffeesatz Project Authors | SIL Open Font License 1.1 | Base de «Doc Linóleo», la letra de los títulos |
| Alegreya Sans | The Alegreya Sans Project Authors (Juan Pablo del Peral, Huerta Tipográfica) | SIL Open Font License 1.1 | Base de «Doc Texto», la letra de lectura |
| qrcode-generator | Kazuhiko Arase | MIT | Dibujar el código QR del duelo LAN |
| jsQR | Cosmo Wolfe | Apache License 2.0 | Leer el código QR con la cámara |

«Doc Linóleo» y «Doc Texto» son versiones modificadas (`tools/letra.py`): los títulos van tallados en facetas, con dos dibujos por letra, y el texto trae números y subíndices de química. Se distribuyen bajo la misma licencia OFL 1.1. «Doc Signos», los 103 íconos del juego, es dibujo original del proyecto (`tools/signos.py`).

Herramientas de compilación (no van dentro del juego): Capacitor (MIT, Ionic) para el APK, Playwright (Apache 2.0) para las pruebas y Pillow (HPND) para los íconos.

Datos científicos: valores públicos de química y física nuclear (IUPAC; energías de enlace nuclear de referencia; fórmula semiempírica de Weizsäcker; líneas de emisión aproximadas basadas en tablas públicas de espectros atómicos).
