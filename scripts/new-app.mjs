#!/usr/bin/env node
// Crea la app a partir de un kit, de forma determinista.
// Uso: node scripts/new-app.mjs web-supabase [carpeta-destino]   (por defecto: la raíz del repo)
import { cpSync, existsSync, readdirSync, rmSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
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
const skip = new Set(["node_modules", ".next", "next-env.d.ts", "tsconfig.tsbuildinfo"]);
cpSync(join(root, "kits", kit), target, {
  recursive: true,
  filter: (src) => !src.split(/[\\/]/).some((part) => skip.has(part)),
});
// Si la app se crea en la raíz, el repo deja de ser plantilla: se quitan los kits.
if (target === resolve(root)) rmSync(join(root, "kits"), { recursive: true, force: true });
console.log(`App creada desde kits/${kit} en ${target}.
Siguiente:
  npm install
  npx supabase start
  npx supabase status -o env   -> copia los valores a .env.local (ver .env.example)
  npm run dev
  node scripts/check.mjs`);
