#!/usr/bin/env node
// Guardas deterministas de seguridad. No necesitan Docker ni base de datos.
// Cada regla imprime el archivo y qué usar en su lugar.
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
