# Qué es el archivo privado y cómo se hace

Un repositorio privado es la misma carpeta del proyecto, pero solo la ven tú y quien invites.

## Qué va en cada lado

| Privado: `doc-element-privado` | Público: `doczero` |
|---|---|
| Código legible (`src/`, `tools/`) | El juego ya compilado |
| Documentos, historia y planes | Página de descargas |
| Auditorías y relevos | Aviso legal y licencia |
| Historial completo | Lo que decidas conservar |

**Nunca, en ninguno de los dos:** llaves de firma, contraseñas, cédula, dirección ni datos del banco. Eso va en una memoria USB y en un gestor de contraseñas.

## Pasos

1. **Tú:** crea el repositorio en https://github.com/new?name=doc-element-privado&visibility=private, vacío.
2. **Tú:** dale acceso a Claude en https://github.com/apps/claude/installations/select_target.
3. **Tú:** avisa que ya está.
4. **La IA:** copia el código, los documentos y el historial, y compara que no falte nada.
5. **La IA:** deja en el público solo el juego, con un cambio normal y sin reescribir la historia.

## Lo que debes saber

- **Lo que ya fue público pudo copiarse.** Moverlo evita copias nuevas, no las anteriores.
- **El historial viejo sigue visible** en el repositorio público aunque se quiten los archivos. Ocultarlo exige borrar ese repositorio o volverlo privado, y eso apaga la página del juego en el plan gratuito de GitHub. Se decide contigo.
- **El juego web siempre entrega su código al navegador.** Va reducido y cuesta leerlo, pero no es secreto. Te protegen la licencia y el registro.
