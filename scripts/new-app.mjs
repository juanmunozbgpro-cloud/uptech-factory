#!/usr/bin/env node
// Crea la app a partir de un kit, de forma determinista.
// Uso: node scripts/new-app.mjs web-supabase [carpeta-destino]   (por defecto: la raíz del repo)
import { cpSync, existsSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const kit = process.argv[2];
const kits = readdirSync(join(root, "kits"));
if (!kit || !kits.includes(kit)) {
  console.error(`Uso: node scripts/new-app.mjs <kit> [destino]\nKits disponibles: ${kits.join(", ")}`);
  process.exit(1);
}
const target = resolve(process.argv[3] ?? root);
if (existsSync(join(target, "package.json"))) {
  console.error(`Ya existe ${join(target, "package.json")}: este destino ya tiene una app.`);
  process.exit(1);
}
// Si el destino ya tiene AGENTS.md (reglas del workspace), el del kit se añade al final en vez de sustituirlo.
const agentsPath = join(target, "AGENTS.md");
const ownAgents = existsSync(agentsPath) ? readFileSync(agentsPath, "utf8") : null;
const skip = new Set(["node_modules", ".next", "next-env.d.ts", "tsconfig.tsbuildinfo"]);
cpSync(join(root, "kits", kit), target, {
  recursive: true,
  filter: (src) => !src.split(/[\\/]/).some((part) => skip.has(part)),
});
if (ownAgents !== null) {
  const kitAgents = join(root, "kits", kit, "AGENTS.md");
  const extra = existsSync(kitAgents) ? readFileSync(kitAgents, "utf8") : "";
  writeFileSync(agentsPath, `${ownAgents.trimEnd()}\n\n${extra}`);
}
// Un project_id único por app evita choques si corren varias apps con Supabase a la vez.
const cfg = join(target, "supabase", "config.jsonc");
if (existsSync(cfg)) {
  const id = basename(target).toLowerCase().replace(/[^a-z0-9-]/g, "-") || "app";
  writeFileSync(cfg, readFileSync(cfg, "utf8").replace(/"project_id":\s*"[^"]*"/, `"project_id": "${id}"`));
}
// Si la app se crea en la raíz, el repo deja de ser plantilla: se quitan los kits.
if (target === resolve(root)) rmSync(join(root, "kits"), { recursive: true, force: true });
console.log(`App creada desde kits/${kit} en ${target}.
Siguiente: npm install && npm run dev   (arranca Docker, Supabase y la app)`);
