#!/usr/bin/env node
// Guardas deterministas de seguridad. No necesitan Docker ni base de datos.
// Cada regla imprime el archivo y qué usar en su lugar.
// Uso: node scripts/guard.mjs          reglas de seguridad (fallan el check)
//      node scripts/guard.mjs --slop   avisos de "cara de IA" en la interfaz (no fallan; los revisa /design-pass)
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, relative } from "node:path";

const root = process.cwd();
const errors = [];
const walk = (dir) =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
const rel = (p) => relative(root, p).replaceAll("\\", "/");

const src = existsSync(join(root, "src")) ? walk(join(root, "src")).filter((f) => /\.(m?[jt]sx?)$/.test(f)) : [];
// Un verde que no midió nada es un error.
if (!src.length) {
  console.error("guard: no encontró archivos en src/ que revisar");
  process.exit(1);
}

if (process.argv.includes("--slop")) {
  // Avisos, no errores: el juicio final es de quien mira las capturas.
  const EMOJI = /\p{Extended_Pictographic}/u;
  const GENERIC = /siguiente nivel|soluciones innovadoras|potencia tu|lleva tu negocio|sin esfuerzo|en el mundo actual|revoluciona|next level|seamless|unlock the power|elevate your|cutting-edge/i;
  const warnings = [];
  for (const file of src.filter((f) => f.endsWith(".tsx"))) {
    readFileSync(file, "utf8").split("\n").forEach((line, i) => {
      if (/^\s*(\/\/|\*)/.test(line)) return;
      if (EMOJI.test(line)) warnings.push(`${rel(file)}:${i + 1}: emoji en la interfaz; si hace de icono, usa un SVG del sistema de iconos.`);
      if (GENERIC.test(line)) warnings.push(`${rel(file)}:${i + 1}: frase genérica de IA; escribe algo concreto de este negocio.`);
    });
  }
  console.log(warnings.length ? warnings.join("\n") : "slop: sin avisos");
  process.exit(0);
}
for (const file of src) {
  const code = readFileSync(file, "utf8");
  const r = rel(file);
  // 1. La clave secreta solo se lee en el cliente admin.
  if (/SUPABASE_SECRET_KEY|SERVICE_ROLE/.test(code) && r !== "src/lib/supabase/admin.ts")
    errors.push(`${r}: lee la clave secreta de Supabase. Usa createAdminClient() de src/lib/supabase/admin.ts solo en servidor.`);
  // 2. Variables públicas con nombre de secreto.
  if (/NEXT_PUBLIC_[A-Z_]*(SECRET|SERVICE|PRIVATE)/.test(code))
    errors.push(`${r}: una variable NEXT_PUBLIC_ con nombre de secreto llegaría al navegador.`);
  // 3. Componentes de cliente no importan código de servidor.
  if (/^\s*["']use client["']/.test(code) && /@\/lib\/supabase\/(server|admin)/.test(code))
    errors.push(`${r}: componente de cliente importa un cliente de servidor. Usa @/lib/supabase/client o una Server Action.`);
}

// 4. Toda tabla creada en migraciones tiene RLS activada.
const migDir = join(root, "supabase", "migrations");
if (existsSync(migDir)) {
  const sql = readdirSync(migDir).filter((f) => f.endsWith(".sql")).map((f) => readFileSync(join(migDir, f), "utf8")).join("\n").toLowerCase();
  const tables = [...sql.matchAll(/create table (?:if not exists )?(public\.)?"?(\w+)"?/g)].map((m) => m[2]);
  for (const t of tables)
    if (!new RegExp(`alter table (public\\.)?"?${t}"? enable row level security`).test(sql))
      errors.push(`supabase/migrations: la tabla ${t} no tiene "alter table public.${t} enable row level security".`);
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`guard: ok (${src.length} archivos)`);
