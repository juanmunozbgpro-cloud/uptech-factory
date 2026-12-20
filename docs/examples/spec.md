# Plantilla de referencia de una spec

Marca el nivel de precisión esperado. Sustituye cada `[...]`; lo que sobre, se borra.

## User Story 1 — [Resultado que consigue la persona] (Priority: P1)

[Quién] [hace qué] [con qué punto de partida y qué resultado observable].

**Why this priority**: [qué resultado del producto depende de esta historia].

**Independent Test**: [pasos exactos para probarla sola, con datos concretos].

**Acceptance Scenarios**:
1. **Given** [estado inicial concreto], **When** [acción], **Then** [resultado observable con el texto o valor exacto].
2. **Given** [caso límite: caducado, repetido, sin permiso], **When** [acción], **Then** [qué se muestra y qué NO se revela].
3. **Given** [datos de otra organización o usuario], **When** [se intenta acceder], **Then** [no se ve nada y se explica por qué].

## Diseño
- **Fuente**: handoff de Claude Design en `design/handoff/` (marca en la skill `brand`)
- **Pantallas**: [pantalla] → US1
- **Estados por pantalla**: [pantalla] — cargando, vacío, error, éxito
- **Navegación**: [cómo se llega a cada pantalla]

## Datos y acceso
- **Entidades**: [entidad (campos clave)] · [entidad (campos clave)]
- **Tenancy**: [por organización / por usuario / pública], con RLS
- **Roles**: [rol] — [qué puede]; [rol] — [qué puede]
- **Datos sensibles**: [campos y cómo se protegen]

## Seguridad y abuso
- [Amenaza concreta y la medida que la impide, con su límite numérico]

## Funciones agénticas *(solo si una IA actúa)*
- **Paso** [nombre]: [código / agente / persona] · autonomía [sugiere / actúa con aprobación / actúa sola con auditoría]
- **Herramientas**: [herramienta — qué cambia en qué sistema — reversible sí/no]

## Cómo sabremos que funcionó
- [Métrica observable y umbral, p. ej. "el flujo completo grabado pasa 10 de 10 veces"]

## Fuera de alcance / Futuro
- [Lo que no se hace ahora]
