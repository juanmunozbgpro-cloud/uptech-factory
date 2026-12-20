# uptech-factory

Fábrica de UpTech AI para construir software y sistemas agénticos seguros, verificados y listos para producción. Un solo estándar: producción.

## Empezar una app

1. En GitHub: **Use this template** → crea un repo nuevo (privado) → clónalo.
2. Ábrelo en Claude Code y escribe `/interview`.

A partir de ahí Claude guía todo el proceso:

| Paso | Comando | Resultado |
|---|---|---|
| Definir | `/interview` | `docs/brief.md` y prompts para Claude Design |
| Diseñar | Claude Design | Design system y pantallas |
| Especificar | `/speckit-specify`, `/speckit-clarify` | Spec aprobada por ti |
| Planificar | `/speckit-plan`, `/speckit-tasks` | Plan y tareas |
| Construir | `/speckit-implement`, `/design-pass`, `/speckit-converge` | App funcionando y fiel al diseño |
| Publicar | `/ship` | PR verificado; EasyPanel despliega al fusionar |

Claude crea la app, levanta Docker y Supabase, ejecuta pruebas y la preview de producción por sí mismo.

## Requisitos de tu máquina
Node 22+, Git, Docker Desktop, gitleaks y uv. En Windows funciona con Claude Code de escritorio.

## Qué hay dentro
- `AGENTS.md`: reglas y operación del workspace, fuente única (`CLAUDE.md` solo lo importa; otros agentes leen `AGENTS.md`).
- `.claude/`: permisos, hooks de verificación, skills (`interview`, `design-pass`, `fix`, `ship`, spec-kit) y el agente `reviewer`.
- `kits/web-supabase`: Next.js + Supabase multitenant con RLS, auth, Docker y e2e.
- `presets/uptech` y `.specify/`: constitución y plantillas de spec.
- `scripts/check.mjs`: la definición de "terminado", igual en local y en CI.

## Actualizar una app ya creada
Cada app es una copia: no se actualiza sola. En una rama nueva de la app: `node scripts/update-workspace.mjs <ruta-de-uptech-factory>` muestra qué cambiaría y `--apply` lo copia (skills, agentes, hooks, plantillas, check y CI; el `.mcp.json` solo si falta). No toca su código, specs, diseño, marca, `CLAUDE.md`/`AGENTS.md` ni la constitución; esos se fusionan con Claude conservando lo propio de la app.
