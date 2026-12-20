#!/usr/bin/env node
// Lleva a una app ya creada la última versión del workspace, sin tocar su código ni sus specs.
// Uso (desde la raíz de la app, en una rama nueva):
//   node scripts/update-workspace.mjs <ruta-de-uptech-factory>           muestra qué cambiaría
//   node scripts/update-workspace.mjs <ruta-de-uptech-factory> --apply   lo copia
// Revisa después con `git diff`. No toca CLAUDE.md, AGENTS.md, la constitución ni la marca: son de la app.
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

const source = resolve(process.argv[2] ?? "");
const apply = process.argv.includes("--apply");
const app = process.cwd();
if (!process.argv[2] || !existsSync(join(source, "presets", "uptech"))) {
  console.error("Uso: node scripts/update-workspace.mjs <ruta-de-uptech-factory> [--apply]");
  process.exit(1);
}
// Del workspace (se actualizan). Todo lo demás es de la app y no se toca.
const owned = [".claude", ".specify/templates", ".specify/presets", "presets", ".github/workflows", ".github/scripts", "scripts/check.mjs", "scripts/update-workspace.mjs"];
// La marca es de cada app.
const keep = [".claude/skills/brand/"];
const files = (p) => (statSync(p).isDirectory() ? readdirSync(p).flatMap((f) => files(join(p, f))) : [p]);
const differs = (a, b) => !existsSync(b) || !readFileSync(a).equals(readFileSync(b));

let changed = 0;
for (const rel of owned) {
  const from = join(source, rel);
  if (!existsSync(from)) continue;
  for (const f of files(from)) {
    const name = f.slice(source.length + 1);
    const to = join(app, name);
    if (keep.some((k) => name.replaceAll("\\", "/").startsWith(k)) || !differs(f, to)) continue;
    changed++;
    console.log(`${existsSync(to) ? "cambia" : "nuevo "}  ${name}`);
    if (apply) {
      mkdirSync(dirname(to), { recursive: true });
      cpSync(f, to);
    }
  }
}
// El .mcp.json se añade solo si falta: una vez creado, es de la app.
const mcp = join(source, "kits", "web-supabase", ".mcp.json");
if (existsSync(mcp) && !existsSync(join(app, ".mcp.json"))) {
  changed++;
  console.log("nuevo   .mcp.json");
  if (apply) cpSync(mcp, join(app, ".mcp.json"));
}
console.log(changed === 0 ? "El workspace ya está al día." : apply ? `${changed} archivos actualizados. Revisa con git diff y ejecuta node scripts/check.mjs.` : `${changed} archivos cambiarían. Usa --apply para copiarlos.`);
console.log("Aparte, con Claude: fusionar CLAUDE.md/AGENTS.md y .specify/memory/constitution.md con los de la fábrica, conservando lo propio de la app.");
