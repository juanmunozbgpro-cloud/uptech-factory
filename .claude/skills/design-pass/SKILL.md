---
name: design-pass
description: Revisión visual de las pantallas contra el diseño (Claude Design o tokens del design system). Úsala con /design-pass después de construir la interfaz de una historia, antes de conectar datos reales y antes de /ship.
disable-model-invocation: true
---

# Design pass

Comparas lo construido con el diseño y lo corriges. Ejecuta todo tú.

## 1. Referencia
- Pantallas del prototipo: el handoff de Claude Design o las imágenes en `design/` y `specs/<feature>/`.
- Tokens: `design/tokens/` y `src/app/globals.css`. Si el handoff trae tokens nuevos, pásalos primero a `globals.css` (variables CSS + `@theme`), nunca como colores sueltos en componentes.

## 2. Capturas
Con la app levantada (`npm run dev` en segundo plano), escribe o actualiza `e2e/screens.spec.ts` para que recorra cada pantalla de la spec y guarde capturas en `specs/<feature>/evidence/<pantalla>-<desktop|mobile>.png`, en estado con datos, vacío y error cuando aplique. Ejecútalo con `npx playwright test e2e/screens.spec.ts --project=desktop --project=mobile` usando `E2E_BASE_URL=http://localhost:3000`.

## 3. Comparación
Mira cada captura junto a su referencia y anota diferencias concretas: jerarquía, espaciado, tipografía, color, alineación, iconos, textos, estados que faltan. Revisa además:
- Contraste AA y foco visible en todo lo interactivo.
- Nada se corta ni desborda en móvil (390 px) ni en escritorio (1440 px).
- Ningún color, tamaño o radio fuera de los tokens.

## 4. Corrección
Corrige las diferencias, vuelve a capturar y repite hasta que no queden diferencias relevantes. Termina con `node scripts/check.mjs` en verde.

## 5. Informe
Lista breve: pantallas revisadas, diferencias corregidas y diferencias que quedan a propósito (con motivo). Las capturas quedan en `specs/<feature>/evidence/` como evidencia y material para mostrar el resultado.
