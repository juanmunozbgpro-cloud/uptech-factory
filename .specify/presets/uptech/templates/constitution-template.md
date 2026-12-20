# [PROJECT_NAME] — Constitución

Principios que rigen specs, planes e implementación. Base: UpTech Factory.

## Principios

### I. La spec manda
Se construye lo que dice la spec aprobada. Si el comportamiento cambia, cambia primero la spec. Las ideas nuevas van a "Fuera de alcance / Futuro", no al código.

### II. Historias completas, no capas
Una historia está terminada cuando la persona usuaria puede completarla en la interfaz con datos reales, con estados vacío, carga y error resueltos, `node scripts/check.mjs` en verde y evidencia guardada en `specs/<feature>/evidence/`. Un backend sin pantalla, o una pantalla sin datos reales, no está terminado.

### III. Decide lo determinista
Tests, guardas, pruebas de base de datos y build deciden si algo funciona. Una afirmación no cuenta como verificación. Si un error se repite dos veces, se convierte en check. Se verifica contra lo real (ejecutar la función, leer el valor), no contra un sustituto. Un error se arregla en su causa raíz, con una prueba que lo reproduzca, no con un parche que lo oculte.

### IV. Seguro por defecto
- RLS en todas las tablas, con pruebas de aislamiento entre tenants.
- La clave secreta solo en código de servidor; nada secreto con prefijo `NEXT_PUBLIC_`.
- Toda entrada externa se valida en la frontera (zod); dentro se confía en los tipos.
- Sin redirecciones abiertas, sin datos sensibles en logs ni en errores visibles.

### V. Diseño fiel
La interfaz usa los tokens del design system (`src/app/globals.css` o `design/tokens`), es responsive y accesible (contraste, foco, etiquetas). Cada pantalla de la spec existe y es alcanzable desde la navegación.

### VI. Simple y en el kit
Se usa el kit por defecto (Next.js + Supabase). Se sale de él solo cuando aparece una señal concreta, y se documenta en el plan.

### VII. Listo para producción
Docker con health check, configuración por variables de entorno, sin estado en el proceso (archivos en Storage, trabajos fuera del request), migraciones en git, `node scripts/check.mjs --prod` en verde antes de entregar. No existe un modo demo: la primera entrega es una porción completa con calidad de producción, y los datos sintéticos son solo datos de prueba.

### VIII. Sistemas agénticos *(si una IA actúa en la app)*
- La IA propone; el servidor autoriza. Estado, permisos, colas y aprobaciones viven en el código y en Postgres; el agente es un paso dentro del flujo.
- Cada paso se clasifica como código, agente o persona (por defecto, código) y su autonomía como sugiere, actúa con aprobación o actúa sola con auditoría.
- Toda herramienta con efectos tiene contrato (entrada, resultado, versión), permisos por organización y clave de idempotencia. Un resultado incierto nunca cuenta como éxito: se relee el destino antes de reintentar.
- Una aprobación queda atada a la versión exacta aprobada; si el dato cambia, caduca.
- Cada acción deja traza (quién, qué, con qué evidencia y coste). Las llamadas al modelo pasan por una sola capa con tope de coste y modelo intercambiable.
- Se mide con evaluaciones repetibles antes de entregar; "funciona" es un número, no una impresión.

## Gobernanza
Esta constitución prevalece sobre preferencias de implementación. Cambiarla requiere aprobación de [OWNER] y una nota con fecha en esta sección.

**Version**: 1.1.0 | **Ratified**: [RATIFICATION_DATE] | **Last Amended**: [LAST_AMENDED_DATE]
