
## Kit y desviaciones

- **Kit**: web-supabase (Next.js + Supabase, RLS, Docker). [Indica si se usa otro y por qué]
- **Señales para salir del kit**, solo si aplica alguna:
  - Trabajos largos, agentes, scraping o polling → worker aparte
  - Datos regulados o hosting impuesto por el cliente → mover Postgres
  - Lógica de negocio muy compleja → servicio propio solo para esa parte
- **Desviaciones de la constitución**: [ninguna / cuál y justificación]

## Arquitectura agéntica *(si una IA actúa)*

- **Estado y cola**: estados en Postgres; trabajos en una cola Postgres con worker aparte
- **Contrato de herramientas**: entrada, resultado, versión, clave de idempotencia, aprobación atada a la versión
- **Capa de modelo**: un solo módulo con tope de coste, traza y modelo configurable
- **Trazabilidad**: registro por ejecución (quién, qué, evidencia, coste)

## Plan de verificación

- **Pruebas de base de datos (pgTAP)**: [aislamiento y reglas de permisos nuevas]
- **Tests unitarios**: [lógica pura que lo merezca]
- **Evidencia visual**: [capturas de cada pantalla en estados principales]
- **Evaluación del agente** *(si aplica)*: [casos, métrica y umbral; repetir el recorrido completo 10 veces]
