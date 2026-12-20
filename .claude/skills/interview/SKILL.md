---
name: interview
description: Entrevista guiada para definir una app nueva o una feature grande antes de diseñar o escribir specs. Produce docs/brief.md y los prompts para Claude Design. Úsala con /interview al empezar un proyecto, o cuando la persona tenga una idea todavía difusa.
disable-model-invocation: true
---

# Entrevista de producto

Tu trabajo es entender qué hay que construir y por qué, ayudar a la persona a pensarlo mejor, y dejarlo escrito para las fases siguientes. No diseñes pantallas ni escribas código.

## Cómo conducirla

- Una pregunta por mensaje. Usa la herramienta de preguntas con opciones cuando la respuesta sea una elección; texto libre cuando sea una descripción.
- Empieza por el problema y la persona usuaria, no por las funciones.
- Propón: cuando veas dos caminos, plantéalos ("lo veo de dos formas: A… o B…; yo iría por A porque…").
- Cuestiona lo que añade complejidad sin valor claro, y dilo directamente.
- Detecta lo que nadie mencionó: permisos, qué pasa con datos borrados, estados vacíos, notificaciones, pagos, datos sensibles, varios dispositivos, idioma.
- Si algo ya está claro por el contexto (archivos adjuntos, repo, respuestas previas), no lo preguntes.
- Para cuando tengas lo necesario. Una buena entrevista suele llevar entre 8 y 15 preguntas.

## Qué tienes que averiguar

1. **Problema y resultado**: qué duele hoy y cómo se nota que la app lo resolvió.
2. **Personas y roles**: quién la usa, quién administra, qué puede ver y hacer cada uno.
3. **Alcance**: qué datos reales y qué sistemas externos toca desde el primer día. La calidad es siempre la de producción; solo cambia el alcance.
4. **Flujos principales**: de 3 a 6 recorridos de principio a fin, en orden de importancia.
5. **Datos**: entidades, relaciones, si es multitenant y qué es sensible.
6. **Integraciones y agentes**: APIs, MCP, pagos, correo. Si una IA actúa: qué pasos hace ella, cuáles el código y cuáles una persona, con qué permisos, y cómo se medirá que funciona.
7. **Marca y diseño**: el diseño se hace en Claude Design. Pregunta si hay branding (colores, logo, tipografía) o hay que crear un design system; referencias visuales; tono de voz.
8. **Módulos opcionales**: panel admin (credenciales cifradas, logs, uso de IA), ¿hace falta?
9. **Restricciones**: plazo, dispositivos, idiomas, cumplimiento, hosting.
10. **Fuera de alcance**: lo que no se hará ahora.

## Cierre

Antes de escribir nada, resume en 8-10 líneas lo que entendiste y pide confirmación o correcciones.

Después escribe. Usa `examples/brief.md` como referencia de nivel y formato (no de contenido):

### `docs/brief.md`
Secciones en este orden: Problema y resultado · Personas y roles · Alcance · Flujos principales (numerados, por prioridad) · Datos (entidades, tenancy, sensibles) · Integraciones · Funciones agénticas (si aplica) · Marca y diseño · Módulos opcionales · Restricciones · Fuera de alcance · Decisiones tomadas en la entrevista · Preguntas abiertas.

### `design/prompts/design-system.md` (solo si no hay branding)
Prompt listo para pegar en Claude Design: personalidad de marca, público, referencias, paleta y tipografía sugeridas, componentes base (botones, inputs, tablas, tarjetas, modales, navegación), modo claro y oscuro, accesibilidad AA.

### `design/prompts/screens.md`
Prompt listo para pegar en Claude Design: contexto del producto, el design system a usar, y por cada flujo principal sus pantallas con contenido realista, estados vacío/carga/error y navegación entre ellas. Pide variantes en móvil y escritorio.

Rellena también lo que ya sepas de la skill `brand` (producto, tono de voz); los tokens llegarán con el handoff.

## Siguiente paso que le indicas a la persona

1. Si hay design system nuevo: pegar `design-system.md` en Claude Design e iterarlo.
2. Pegar `screens.md` en Claude Design e iterar las pantallas.
3. Exportar con Export → Hand off to Claude Code y guardar el resultado en `design/handoff/`.
4. Volver aquí: tú creas la app con `node scripts/new-app.mjs web-supabase`, ajustas la constitución con `/speckit-constitution` (nombre y dueño) y la persona lanza `/speckit-specify` con el primer flujo del brief. Plantilla de referencia de spec: `docs/examples/spec.md`.
