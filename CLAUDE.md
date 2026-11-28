# uptech-factory

Plantilla de UpTech Solutions para construir apps. Lee el código antes que este archivo: aquí solo está lo que el código no muestra.

## Cómo se trabaja
- Todo cambio termina con `node scripts/check.mjs` en verde. Es la definición de "terminado"; no la sustituyas por una afirmación.
- `node scripts/check.mjs --prod` antes de abrir un PR hacia main.
- Los hooks de `.claude/settings.json` ejecutan lint al editar, el check al completar una tarea y al terminar la sesión. Si un hook te bloquea, arregla la causa; no edites el hook para que pase.
- Las specs viven en `specs/`. Si cambia el comportamiento, cambia primero la spec.

## Flujo de una app
`/interview` → Claude Design (design system y pantallas) → `node scripts/new-app.mjs web-supabase` → `/speckit-specify` → `/speckit-clarify` → `/speckit-plan` → `/speckit-tasks` → `/speckit-implement` → `/design-pass` → `/speckit-converge` → `/ship`. La constitución está en `.specify/memory/constitution.md`; las plantillas de UpTech, en `presets/uptech/` (se reinstalan con `specify preset add --dev ./presets/uptech`).

## Operación: hazlo tú, no se lo pidas a la persona
- Crear la app: `node scripts/new-app.mjs web-supabase` y `npm install`.
- Desarrollo: `npm run dev` arranca Docker Desktop si hace falta, Supabase local, escribe `.env.local` y levanta la app en http://localhost:3000. Lánzalo en segundo plano.
- Producción local: `npm run preview` construye la imagen Docker de producción y la sirve en http://localhost:3100. `npm run preview:down` la detiene.
- Pruebas: `npm run e2e` (contra la preview), `npm run test:db` (RLS). `node scripts/check.mjs --prod` lo ejecuta todo.
- Los enlaces de login locales llegan a Mailpit (la URL la imprime `npm run setup`).
- Diseño: el handoff de Claude Design va en `design/handoff/`; la marca, en la skill `brand`. Revisión visual: `/design-pass`.
- Revisión: agente `reviewer`. Publicar: `/ship`. Al final de una sesión con correcciones: `/learn`.

## Límites
- Nunca leas `.env*` ni credenciales. Los secretos van en `.env` local (ignorado) o en el gestor de secretos del entorno.
- Nada toca producción desde una sesión: ni bases de datos, ni deploys, ni MCPs con escritura.
- `scripts/check.mjs`, `.claude/hooks/` y `.github/workflows/` son el juez: no los modifiques en la misma tarea que el código que juzgan.

## Trampas conocidas
(Se añaden aquí solo las que no se puedan convertir en un check. Si se puede, conviértela en check.)
