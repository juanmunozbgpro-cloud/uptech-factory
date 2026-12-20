---
name: learn
description: Convierte las correcciones de la persona en mejoras permanentes del workspace. Úsala con /learn al final de una sesión, o cuando la persona corrija lo mismo por segunda vez.
disable-model-invocation: true
---

# Learn

Revisa la conversación y lista cada corrección que hizo la persona ("no uses X", "ese texto es muy formal", "esto siempre va así"). Para cada una, elige el nivel más alto donde se pueda fijar:

1. **Check determinista**: una regla en `scripts/guard.mjs` (en apps creadas desde un kit), un test o una regla de lint que falle si se repite. Siempre la primera opción.
2. **Estructura**: un componente, helper o tipo que haga que el camino correcto sea el fácil.
3. **Skill**: una línea en la skill que corresponda (`brand` para tono y estilo, `design-pass`, `interview`, `ship`), en "Reglas" o "Nunca".
4. **AGENTS.md**: solo si no encaja en nada de lo anterior y es algo que el código no muestra. Sección "Trampas conocidas".

Reglas:
- Cada lección en tres partes cortas: **Qué** (la regla), **Por qué** (lo que pasó) y **Prueba** (el check que la hace cumplir, o "sin check" si no se pudo). Nada que el modelo ya haría bien por sí solo.
- Antes de añadir, busca si ya existe algo parecido y actualízalo en vez de duplicar.
- Si una lección contradice otra existente, pregunta a la persona cuál vale.
- No modifiques `scripts/check.mjs`, `.claude/hooks/` ni `.github/workflows/` aquí: propón el cambio para hacerlo aparte.

Termina mostrando la lista: corrección → dónde quedó fijada.
