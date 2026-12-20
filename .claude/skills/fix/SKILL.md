---
name: fix
description: Arregla un error o regresión en su causa raíz, con una prueba que lo reproduce. Úsala con /fix cuando algo ya construido falla, en vez del flujo de spec.
disable-model-invocation: true
---

# Fix

1. **Reproduce.** Un comando o prueba que falla, con su salida. Sin reproducción no hay arreglo: pide los datos que falten.
2. **Causa raíz.** Pregunta "por qué" hasta llegar a una decisión equivocada del código. Si el estado que provocó el síntoma no debería existir, busca qué lo produjo; un guard, reintento o valor por defecto que solo lo oculta no es arreglo. Si dos arreglos con la misma premisa fallan, escribe la premisa y pruébala antes del siguiente.
3. **Prueba primero.** Un test que falle por esa causa (pgTAP si es de datos o permisos). Pruébalo contra lo real, no contra un sustituto.
4. **Cambio mínimo en la causa.** Borra lo que quede muerto; no añadas capas.
5. **Verifica.** La prueba pasa, `node scripts/check.mjs` en verde y el flujo afectado ejecutado de verdad.
6. Si el arreglo cambia un comportamiento descrito en la spec, actualiza la spec primero. Si el error pudo repetirse, conviértelo en check o estructura con `/learn`.

Termina con tres líneas: causa, prueba añadida y archivos cambiados.
