---
name: ship
description: Prepara una feature para producción y abre el PR. Úsalo con /ship cuando las tareas de la feature estén completas.
disable-model-invocation: true
---

# Ship

Ejecuta todo tú; no le pidas a la persona que corra comandos.

1. `node scripts/check.mjs --prod`. Incluye build, auditoría, pruebas de base de datos y e2e contra la imagen de producción en Docker. Si algo falla, arréglalo y repite.
2. Lanza el agente `reviewer`. Arregla los hallazgos críticos e importantes que haya demostrado y vuelve al paso 1.
3. Comprueba que `specs/<feature>/evidence/` tiene capturas de cada pantalla de la spec (móvil y escritorio). Si faltan, genéralas con Playwright contra `npm run preview`.
4. Abre un PR hacia main con: qué hace la feature (enlazando la spec), cómo se verificó (salida resumida de check, hallazgos del revisor y cómo se resolvieron) y capturas.
5. El despliegue no lo haces tú: EasyPanel publica automáticamente cuando la persona fusiona el PR en main. Si la app aún no está configurada en EasyPanel, indícale que siga `docs/deploy.md`.
