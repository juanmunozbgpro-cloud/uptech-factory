---
name: design-pass
description: Revisión visual de las pantallas construidas contra el handoff de Claude Design. Úsala con /design-pass después de construir la interfaz de una historia, después de conectar datos reales y antes de /ship.
disable-model-invocation: true
---

# Design pass

Comparas lo construido con el diseño de Claude Design y lo corriges. Ejecuta todo tú.

## 1. Referencia
- El handoff de Claude Design en `design/handoff/` (código, tokens y pantallas). Si no está, pídele a la persona que lo exporte desde Claude Design (Export → Hand off to Claude Code) y guárdalo ahí.
- Marca: skill `brand`. Si el handoff trae tokens nuevos, pásalos primero a `src/app/globals.css` (variables + `@theme`) y actualiza `brand`; nunca colores sueltos en componentes.
- Si la skill `modern-web-guidance` está instalada, consúltala para diálogos, formularios, tablas, accesibilidad y rendimiento antes de escribir soluciones propias.

## 2. Auditoría y capturas
1. Añade a `e2e/routes.ts` cada pantalla de la feature, con un `prepare` para sus estados (vacío, con datos difíciles: textos larguísimos, correos sin espacios, sin foto, muchas filas).
2. Con la app levantada (`npm run dev` en segundo plano): `E2E_BASE_URL=http://localhost:3000 npx playwright test --project=screens`. Mide cada pantalla a 320, 375, 1440 y en oscuro: desborde, elementos que tapan, contraste y errores de consola. Lo que reporte se arregla; no se silencia (`data-contrast-ok` solo para texto sobre imagen ya revisado a ojo).
3. Copia las capturas de `test-results/screens/` a `specs/<feature>/evidence/`.
4. `node scripts/guard.mjs --slop` (en apps creadas desde un kit): revisa cada aviso de "cara de IA".

## 3. Comparación
Mira cada captura junto a la pantalla del handoff y anota diferencias concretas: jerarquía, espaciado, tipografía, color, alineación, iconos, textos, estados que faltan. Revisa además:
- Contraste AA y foco visible en todo lo interactivo.
- Nada se corta ni desborda en móvil (390 px) ni en escritorio (1440 px), con textos reales largos.
- Ningún color, tamaño o radio fuera de los tokens.

## 4. Corrección
Corrige, vuelve a capturar y repite hasta que no queden diferencias relevantes. Termina con `node scripts/check.mjs` en verde.

## 5. Informe
Pantallas revisadas, diferencias corregidas y diferencias que quedan a propósito (con motivo). Las capturas quedan como evidencia y como material para presentaciones y videos.
