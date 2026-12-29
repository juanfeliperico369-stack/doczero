# Propiedad intelectual y patentes posibles de Doc Element

**Análisis de patentabilidad y estrategia de protección** · diciembre de 2026

> ⚖️ **Aviso:** análisis preliminar con información pública. **No es una opinión legal.** Antes de gastar en una patente, pide una búsqueda de antecedentes y una opinión a un agente de patentes.

---

## 1. Resumen

1. **Lo que más protege a Doc Element es el derecho de autor**, sobre código, historia, personajes y arte, y la **marca**, sobre el nombre y el logo. Ambos son baratos y rápidos (ver `DERECHOS_DE_AUTOR.md`).
2. **Las patentes son poco probables y caras para este proyecto:**
   - En la Comunidad Andina, la Decisión 486 de 2000 (art. 15) excluye como invención los **programas de ordenador como tales** y los **métodos para juegos**.
   - En Europa ya no hay novedad: el juego es público desde el 4 de noviembre de 2026 y allí no hay período de gracia.
   - En EE. UU. sería posible solo con una contribución técnica concreta, y aun así es caro e incierto.
3. **Fecha límite si quieres intentarlo:** la Decisión 486 (art. 17) y EE. UU. dan **12 meses de gracia** desde que el propio inventor divulga. Como la primera publicación fue el **4 de noviembre de 2026**, cualquier solicitud debería presentarse **antes del 4 de noviembre de 2027**.
4. **Recomendación:** no gastar en patentes de invención ahora. Invertir en el **registro de marca** (clases 9 y 41), el **registro de derechos de autor** (DNDA, en general gratuito) y, si el juego despega, evaluar una **patente de diseño** de la interfaz o de los íconos en EE. UU.

## 2. Marco legal en breve

| Jurisdicción | ¿Se patenta software o mecánicas de juego? | Período de gracia | Situación de Doc Element |
|---|---|---|---|
| **Colombia y Comunidad Andina** (Decisión 486) | No como tales: el art. 15 excluye programas de ordenador, métodos matemáticos, reglas o métodos para juegos y formas de presentar información. Sí puede patentarse una invención **técnica** que use software | 12 meses (art. 17) desde la divulgación por el inventor | Plazo hasta el 4 de noviembre de 2027, solo para aspectos técnicos |
| **Estados Unidos** | Solo si no es una «idea abstracta» o si añade algo «significativamente más» (Alice Corp. v. CLS Bank, 2014). Las mecánicas de juego suelen rechazarse | 12 meses (35 U.S.C. § 102(b)(1)) | Posible solo para aspectos técnicos, con costo alto |
| **Europa** (EPO) | Programas «como tales» excluidos; se patentan invenciones con efecto técnico | **No hay** (novedad absoluta) | Novedad perdida desde la publicación |
| **Diseño de interfaz o íconos** | EE. UU.: patente de diseño para íconos o interfaces gráficas. Comunidad Andina: diseño industrial (consultar si la SIC acepta interfaces gráficas) | Variable | Opción a evaluar |

## 3. Candidatos analizados

Para cada idea: qué es, qué la haría nueva y técnica, y qué tan probable es protegerla.

| # | Candidato | Descripción técnica | Arte previo probable | Exclusión | Valoración |
|---|---|---|---|---|---|
| 1 | **Combate por síntesis molecular validada** | El jugador construye un grafo molecular. Se valida con valencias y se identifica con un hash de Weisfeiler-Lehman. Sus propiedades químicas determinan el daño, con fatiga por repetición | Hash WL (1968), juegos de combinar elementos (Little Alchemy) y juegos de química | Método para juegos (art. 15 lit. d) | ❌ Muy baja |
| 2 | **Forja nuclear educativa con valle de estabilidad** | Fusión con suma de Z y A, decaimiento β hasta el valle `Zs = A/(1.98+0.0155·A^(2/3))` y energías semiempíricas | Fórmulas públicas de física nuclear | Método matemático o de juego | ❌ Muy baja |
| 3 | **Enlace P2P sin servidor por QR** | Descripción de sesión WebRTC comprimida a unos 127 caracteres, que se intercambia por código QR, sin servidor de señalización | Proyectos de «serverless WebRTC» desde 2013 | Programa como tal | ⚠️ Baja: novedad dudosa |
| 4 | **Verificación automática de que cada nivel educativo tiene solución** | Simulador determinista que comprueba que cada problema puede resolverse con los recursos que el jugador tiene en ese momento y ajusta la dificultad (bajando la vida de la amenaza) hasta que es resoluble | Herramientas de pruebas automáticas y de balance de juegos | Programa o método de juego | ⚠️ Baja |
| 5 | **Ayuda adaptativa por problema** (edición Lab) | Sube el nivel de guía y quita la presión de tiempo solo en el problema que el jugador falló | Sistemas de dificultad adaptativa y tutores inteligentes | Método para actividades intelectuales | ❌ Muy baja |
| 5b | **Generador de problemas de física con solución comprobada** (5.0) | Cada problema nace de una semilla, ajusta sus números a la rejilla del control y se rechaza si no se resuelve dentro de la tolerancia | Generación por plantillas, publicada desde hace años ([ejemplo](https://journal.seriousgamessociety.org/index.php/IJSG/article/download/396/421)) | Método matemático y de juego | ❌ Muy baja |
| 5c | **Árbol de 264 recetas de la vida con cuatro verbos** (5.0) | Selección y orden de especies, ambientes y notas | Juegos de combinar | Regla de juego | ✅ La selección y los textos, por **derecho de autor**; la mecánica, no |
| 5d | **Lenguaje de bloques y retos de El Bucle** (7.0) | El camino se dibuja a partir de un programa que lo resuelve, y se comprueba | Juegos y cursos que enseñan a programar con bloques desde hace décadas | Programa y método de juego | ✅ El código, los textos y los personajes, por **derecho de autor**; la mecánica, no |
| 6 | **Interfaz diegética de nave como menú** | Las salas dibujadas en corte son los botones de navegación | Juegos de gestión de naves y bases | Derecho de autor (arte) o diseño | ✅ Protegible como **diseño o derecho de autor**, no como invención |
| 7 | **Personajes, nave e íconos** | Arte original | — | — | ✅ Derecho de autor + marca |

**Conclusión:** ningún candidato cumple con claridad los tres requisitos (novedad, nivel inventivo y aplicación industrial, sin caer en exclusiones). El valor defendible está en la **expresión** (derecho de autor), el **nombre** (marca) y la **ejecución** (calidad, contenido y comunidad).

## 4. Si aun así quieres intentar una patente

Lo más defendible sería una reivindicación **técnica** sobre el candidato 3 o el 4, por ejemplo:

> *Método implementado por computador para establecer una sesión de datos cifrada entre dos dispositivos sin servidor de señalización, que comprende: generar una oferta de sesión; eliminar de ella los campos redundantes; codificarla en una cadena de longitud reducida; representarla como código óptico; capturarla con la cámara del segundo dispositivo; reconstruir la oferta completa; y devolver una respuesta por el mismo canal óptico.*

Pasos y costos aproximados (orientativos):

1. **Búsqueda de antecedentes:** Espacenet, Google Patents y la base de la SIC. Entre USD 0 y 1.500 si la hace un agente.
2. **Solicitud provisional en EE. UU.:** fija la fecha por 12 meses. Unos USD 65 a 325 en tasas, más la redacción.
3. **Solicitud definitiva o PCT:** entre USD 5.000 y 20.000 o más con agente, sin garantía de concesión.
4. **Plazo duro:** antes del **4 de noviembre de 2027** por el período de gracia.

**Recomendación honesta:** el costo supera el beneficio esperado para un juego educativo independiente. Es mejor invertir ese dinero en la marca, en la publicación en tiendas y en los colegios piloto.

## 5. Estrategia de protección recomendada

| Prioridad | Acción | Costo aproximado | Plazo |
|---|---|---|---|
| 1 | **Registro de derechos de autor en la DNDA** (software, obra literaria y obra artística) | Normalmente gratis (verificar) | Este mes |
| 2 | **Marca «Doc Element»** en la SIC (clases 9 y 41) | Alrededor de COP 2.000.000 por las dos clases | Antes de publicar en tiendas |
| 3 | **Llaves de firma guardadas** fuera de línea, en dos copias | Gratis | Ya |
| 4 | **Licencia propietaria clara** en el repositorio (`LICENSE`) | Gratis | ✅ Hecho |
| 5 | **Secretos comerciales:** las llaves ya están fuera. El contenido y los planes de precios **sí han sido públicos**; pasan al repositorio privado cuando exista | Gratis | Pendiente |
| 6 | **Nombres de dominio y redes** (doc-element, docelement): reservar antes de anunciar | Unos USD 15 al año | Antes del lanzamiento |
| 7 | **Patente de diseño de la interfaz o los íconos en EE. UU.** | Entre USD 1.500 y 3.000 con agente | Solo si hay tracción |

## 6. Fuentes

- Decisión 486 de 2000 de la Comunidad Andina, art. 15 (exclusiones), art. 16 (novedad) y art. 17 (período de gracia de un año). Texto oficial: comunidadandina.org (DEC486.pdf) y WIPO Lex.
- «El mito de los 12 meses: riesgos del período de gracia», Asuntos Legales (5 de diciembre de 2026).
- *Alice Corp. v. CLS Bank International*, 573 U.S. 208 (2014). 35 U.S.C. § 102(b)(1).
