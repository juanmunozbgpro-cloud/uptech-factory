# Vitrina

Para landings, presentaciones y videos: maquetas de dispositivos con la pantalla en HTML real y movimiento con medida.

- `DevicePhone`, `DeviceLaptop` (`devices.tsx`): la pantalla es HTML con los tokens de la app, no una captura.
- `Reveal`, `Tilt`, `Float` (`motion.tsx`): aparecer al entrar, inclinarse hacia el ratón, flotar.

Reglas: el movimiento cuenta algo (no adorna), una o dos piezas flotantes por pantalla como mucho, nada entra de lado,
y todo queda quieto con "reducir movimiento". La auditoría de `e2e/screens.spec.ts` comprueba que nada se desborda.
