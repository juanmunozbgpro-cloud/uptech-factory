
## Reglas de UpTech Factory para estas tareas

**Orden dentro de cada historia** (sustituye el orden genérico de arriba):
1. **Forma de los datos**: tipos de las entidades de la spec y una capa de acceso con datos simulados que tenga la misma forma.
2. **Interfaz desde Claude Design**: parte del código del handoff (`design/handoff/`): pasa sus tokens a `globals.css` y adapta sus componentes a la app (rutas de Next, componentes de `src/components/`, tokens en vez de valores sueltos), usando los datos simulados. Completa los estados vacío, carga y error que el prototipo no tenga.
3. **Revisión visual**: `/design-pass` (capturas en móvil y escritorio contra el handoff → `specs/<feature>/evidence/`). Aprobación de la interfaz antes de seguir.
4. **Datos reales**: migración con RLS, prueba pgTAP de aislamiento y permisos, y cambio de la capa simulada por Supabase sin tocar las pantallas.
5. **Cierre**: `node scripts/check.mjs` en verde y capturas finales con datos reales.

**Cada tarea** termina con `node scripts/check.mjs` en verde. Si falla, se corrige antes de marcarla completada (el hook lo impide de todos modos).

**Fase final (Polish)** incluye siempre:
- Datos de prueba realistas (seed), incluidos los difíciles (textos larguísimos, sin foto, cientos de filas); cada pantalla en `e2e/routes.ts` y `/design-pass` en verde
- Si hay agentes: evaluación repetible en verde y traza de cada acción comprobada
- `node scripts/check.mjs --prod` en verde
- Revisión por un agente de contexto limpio, que solo reporta hallazgos reproducibles
