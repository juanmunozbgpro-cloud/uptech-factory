# Brief — Recordatorios de citas para clínicas (ejemplo de referencia)

## Problema y resultado
Las clínicas pierden entre el 10 y el 20 % de las citas por ausencias. Hoy recepción llama a mano a cada paciente el día anterior. Resultado esperado: menos ausencias y recepción sin llamadas de confirmación; se mide comparando ausencias por mes antes y después.

## Personas y roles
- **Recepción** (usa la app a diario): ve la agenda, envía y revisa confirmaciones.
- **Administrador de la clínica**: configura horarios, plantillas de mensajes y usuarios.
- **Paciente** (no entra a la app): recibe el recordatorio y confirma o cancela desde un enlace.

## Modo
Build: va a usarse en una clínica real tras la demo.

## Flujos principales
1. Recepción ve la agenda del día siguiente con el estado de confirmación de cada cita.
2. La app envía recordatorios automáticos 24 h antes; el paciente confirma o cancela con un clic.
3. Recepción ve las cancelaciones y libera el hueco.
4. El administrador edita la plantilla del mensaje y la hora de envío.

## Datos
- Entidades: clínica, usuario, paciente, cita, recordatorio (estado: pendiente / enviado / confirmado / cancelado).
- Multitenant por clínica: nadie ve datos de otra clínica.
- Sensibles: nombre y teléfono del paciente. Nada clínico (motivo de la cita no se guarda).

## Integraciones
- Envío de SMS/WhatsApp (proveedor a decidir en el plan; credencial solo en servidor).
- Importación de citas por CSV en la primera versión; integración con software de agenda, más adelante.

## Marca y diseño
Sin branding propio: se crea un design system sobrio, cálido y muy legible (recepción lo usa con prisa). Referencias: Linear (densidad), Calendly (claridad).

## Módulos opcionales
Panel admin: no. La configuración cabe en una pantalla de ajustes.

## Restricciones
Español e inglés. Recepción usa escritorio; el paciente, móvil. Demo lista en 2 semanas.

## Fuera de alcance
Pagos, historial clínico, recordatorios por correo, app móvil nativa.

## Decisiones tomadas en la entrevista
- No se guarda el motivo de la cita: evita datos de salud y simplifica el cumplimiento.
- CSV antes que integraciones: valida el producto sin depender de terceros.

## Preguntas abiertas
- ¿Qué proveedor de mensajería ya usan las clínicas objetivo?
