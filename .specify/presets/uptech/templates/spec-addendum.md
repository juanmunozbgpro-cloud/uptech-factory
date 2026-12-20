
## Diseño *(mandatory si hay interfaz)*

- **Fuente**: handoff de Claude Design en `design/handoff/` (marca en la skill `brand`)
- **Pantallas**: [lista de pantallas y qué historia cubre cada una]
- **Estados por pantalla**: vacío, carga, error y éxito descritos
- **Navegación**: [cómo se llega a cada pantalla]

## Datos y acceso *(mandatory)*

- **Entidades**: [nombre — campos clave — relación con otras]
- **Tenancy**: [por organización / por usuario / pública] y quién ve qué
- **Roles y permisos**: [rol — puede ver / crear / editar / borrar]
- **Datos sensibles**: [qué campos, cómo se protegen]

## Seguridad y abuso

- [Qué podría hacer un usuario malintencionado y qué lo impide]
- [Límites: tamaño de archivos, rate limits, validaciones]

## Funciones agénticas *(mandatory si una IA actúa)*

- **Pasos**: [paso — código / agente / persona — autonomía: sugiere / actúa con aprobación / actúa sola con auditoría]
- **Herramientas**: [nombre — qué cambia y dónde — reversible sí/no — quién la aprueba]
- **Cómo sabremos que funcionó**: [métrica observable y umbral; casos de evaluación]

## Integraciones y módulos opcionales

- **APIs / MCP externos**: [servicio — para qué — dónde vive su credencial]
- **Panel admin** (credenciales cifradas, logs, uso de IA): [sí / no, y por qué]
- **IA dentro de la app**: [qué hace, con qué proveedor, desde el servidor]

## Fuera de alcance / Futuro

- [Lo que explícitamente no se construye en esta feature]
