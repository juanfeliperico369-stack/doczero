# Si alguien copia Doc Element: qué hacer, paso a paso

> Guía práctica con información pública. No reemplaza a un abogado. No escribas tu cédula ni tu dirección en un repositorio.

## Primero: ¿es una copia?

| Lo que hicieron | ¿Puedes reclamar? | Con qué |
|---|---|---|
| Subieron tu juego, tu código, tus dibujos o tu música | Sí | Derecho de autor |
| Copiaron textos o personajes y cambiaron el nombre | Sí | Derecho de autor |
| Usan «Doc Element» o un logo muy parecido | Sí, y es mucho más fácil con la marca registrada | Marca |
| Hicieron otro juego de química con otra historia y otro arte | No | Las ideas y las reglas de juego son libres |

## Las primeras 24 horas

1. **No escribas nada todavía.** Si se enteran, pueden borrar la prueba.
2. Toma capturas donde se vean la dirección, la fecha y el nombre de la cuenta. Graba un video navegando la página.
3. Descarga el archivo copiado y guarda su huella: `sha256sum archivo`.
4. Guarda la página en web.archive.org.
5. Apunta tres coincidencias que no puedan ser casualidad: una frase exacta, un personaje, un número de nivel.

## Los siguientes 7 días

1. **Prepara tu prueba de fecha:** [EVIDENCIAS.md](EVIDENCIAS.md), el certificado de la DNDA si ya lo tienes y el historial de cambios del repositorio.
2. **Pide el retiro a la plataforma.** Casi siempre es lo más rápido y no cuesta.

| Dónde está la copia | Cómo se pide |
|---|---|
| GitHub | `github.com/contact/dmca` |
| Google Play o Google | Ayuda legal de Google, infracción de derechos de autor |
| App Store | App Store Content Dispute |
| Steam | Formulario de derechos de autor de Valve |
| itch.io, YouTube, TikTok | Su formulario de derechos de autor |
| Otra página web | La empresa que la aloja; se averigua con una búsqueda *whois* |

3. Usa la carta y el aviso en inglés que están en [Derechos de autor, § 7](DERECHOS_DE_AUTOR.md).

**Cuidado:** esos avisos se firman bajo juramento. Reclama solo lo tuyo. Las letras y las dos librerías ajenas no lo son (`NOTICE.md`).

## Si no lo quitan

1. Envía la carta de cese por correo certificado o electrónico certificado.
2. Busca conciliación. La DNDA tiene centro de conciliación; confirma allí el trámite y el costo.
3. Un abogado puede demandar ante un juez o ante la DNDA, y denunciar por los artículos 270 a 272 del Código Penal.
4. Pregúntate cuánto ganan con la copia. Si no ganan nada, el retiro suele bastar.

## Lo que conviene hacer desde hoy

- [ ] Registrar software, historia y personajes en la DNDA.
- [ ] Pedir la marca en la SIC, clases 9 y 41.
- [ ] Guardar cada versión publicada con su huella en dos lugares.
- [ ] No borrar nunca el historial del repositorio.
