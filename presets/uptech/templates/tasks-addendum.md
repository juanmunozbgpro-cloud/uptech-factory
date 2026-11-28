
## Reglas de UpTech Factory para estas tareas

**Orden dentro de cada historia** (sustituye el orden genérico de arriba):
1. **Forma de los datos**: tipos de las entidades de la spec y una capa de acceso con datos simulados que tenga la misma forma.
2. **Interfaz**: pantallas con componentes y tokens del diseño, usando los datos simulados. Estados vacío, carga y error.
3. **Revisión visual**: capturas en móvil y escritorio → `specs/<feature>/evidence/`. Aprobación de la interfaz antes de seguir.
4. **Datos reales**: migración con RLS, prueba pgTAP de aislamiento y permisos, y cambio de la capa simulada por Supabase sin tocar las pantallas.
5. **Cierre**: `node scripts/check.mjs` en verde y capturas finales con datos reales.

**Cada tarea** termina con `node scripts/check.mjs` en verde. Si falla, se corrige antes de marcarla completada (el hook lo impide de todos modos).

**Fase final (Polish)** incluye siempre:
- Datos de demostración realistas (seed) y revisión de cada pantalla con ellos y vacía
- `node scripts/check.mjs --prod` en verde
- Revisión por un agente de contexto limpio, que solo reporta hallazgos reproducibles
