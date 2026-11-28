# Ejemplo de spec (nivel de referencia)

Extracto de una spec bien hecha con las plantillas de UpTech. Úsalo como referencia de precisión, no de contenido.

## User Story 1 — Confirmar cita desde el recordatorio (Priority: P1)

Un paciente recibe un SMS 24 h antes con un enlace y confirma o cancela su cita sin iniciar sesión.

**Why this priority**: es el resultado central del producto; sin esto no baja la tasa de ausencias.

**Independent Test**: crear una cita para mañana, ejecutar el envío y abrir el enlace del mensaje en un móvil.

**Acceptance Scenarios**:
1. **Given** una cita pendiente para mañana, **When** el paciente abre el enlace y pulsa "Confirmar", **Then** la cita pasa a "confirmada" y ve un mensaje con fecha, hora y dirección.
2. **Given** un enlace ya usado o caducado (más de 48 h), **When** se abre, **Then** se muestra "Este enlace ya no es válido, llama a la clínica" con el teléfono, sin datos de la cita.
3. **Given** un enlace de la clínica A, **When** se modifica el identificador en la URL, **Then** no se muestra ninguna cita (el token no es adivinable y está ligado a una sola cita).

## Diseño
- **Fuente**: handoff de Claude Design en `design/handoff/` (marca en la skill `brand`)
- **Pantallas**: Confirmación (móvil) → US1; Agenda (escritorio) → US2
- **Estados por pantalla**: Confirmación — cargando, confirmada, cancelada, enlace no válido. Agenda — sin citas, con citas, error al cargar.
- **Navegación**: Confirmación es pública por enlace; Agenda en /app/agenda desde el menú lateral.

## Datos y acceso
- **Entidades**: cita (clínica, paciente, fecha, estado) · recordatorio (cita, canal, token_hash, enviado_en, caduca_en)
- **Tenancy**: por clínica, con RLS. El paciente no tiene cuenta: accede solo a su cita mediante el token.
- **Roles**: recepción — ver y editar citas de su clínica; admin — además ajustes y usuarios.
- **Datos sensibles**: teléfono del paciente; el token se guarda como hash.

## Seguridad y abuso
- Tokens de 128 bits, un solo uso, caducan a las 48 h; se guarda su hash, nunca el token.
- Rate limit de 10 intentos por minuto por IP en la ruta pública.

## Fuera de alcance / Futuro
- Reprogramar desde el enlace (solo confirmar o cancelar en esta versión).
