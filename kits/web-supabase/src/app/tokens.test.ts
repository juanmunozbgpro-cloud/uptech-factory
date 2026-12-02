import { readFileSync } from "node:fs";
import { join } from "node:path";
import { parse, wcagContrast } from "culori";
import { describe, expect, it } from "vitest";

// Contraste de TODAS las combinaciones de tokens, en claro y en oscuro, no solo las que salen en los ejemplos.
// Si añades tokens de color, añade aquí sus parejas (texto, fondo, mínimo).
const PAIRS: [string, string, number][] = [
  ["foreground", "background", 4.5],
  ["muted", "background", 4.5],
  ["primary-foreground", "primary", 4.5],
  ["primary", "background", 3], // bordes, iconos y foco
];

function themes() {
  const css = readFileSync(join(__dirname, "globals.css"), "utf8");
  const vars = (block: string) =>
    Object.fromEntries([...block.matchAll(/--([\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]));
  const blocks = [...css.matchAll(/:root\s*\{([^}]*)\}/g)].map((m) => vars(m[1]));
  const light = blocks[0] ?? {};
  const dark = { ...light, ...(blocks[1] ?? {}) };
  return { claro: light, oscuro: dark };
}

describe("tokens de color", () => {
  const t = themes();
  it("hay tokens que medir", () => {
    expect(Object.keys(t.claro).length).toBeGreaterThan(3);
  });
  for (const [theme, vars] of Object.entries(t)) {
    for (const [fg, bg, min] of PAIRS) {
      it(`${theme}: ${fg} sobre ${bg} ≥ ${min}`, () => {
        const a = parse(vars[fg]);
        const b = parse(vars[bg]);
        expect(a, `--${fg} no es un color válido: ${vars[fg]}`).toBeTruthy();
        expect(b, `--${bg} no es un color válido: ${vars[bg]}`).toBeTruthy();
        expect(wcagContrast(a!, b!)).toBeGreaterThanOrEqual(min);
      });
    }
  }
});
