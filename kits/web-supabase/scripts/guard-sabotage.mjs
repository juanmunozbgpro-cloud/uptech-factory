#!/usr/bin/env node
// Prueba la guarda rompiendo a propósito: cada regla tiene que cazar SU sabotaje, y el código limpio tiene que pasar.
// Si añades una regla a guard.mjs, añade aquí su sabotaje.
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const guard = join(dirname(fileURLToPath(import.meta.url)), "guard.mjs");
const CLEAN = { "src/lib/ok.ts": "export const ok = 1;\n" };
const cases = [
  { name: "código limpio pasa", files: {}, expect: null },
  { name: "sin archivos no es verde", files: {}, empty: true, expect: "no encontró archivos" },
  { name: "clave secreta fuera de admin.ts", files: { "src/x.ts": "export const k = process.env.SUPABASE_SECRET_KEY;\n" }, expect: "lee la clave secreta" },
  { name: "variable pública con nombre de secreto", files: { "src/x.ts": "export const k = process.env.NEXT_PUBLIC_API_SECRET;\n" }, expect: "nombre de secreto" },
  { name: "cliente importa servidor", files: { "src/x.tsx": '"use client";\nimport { createClient } from "@/lib/supabase/server";\n' }, expect: "componente de cliente importa" },
  { name: "tabla sin RLS", files: { "supabase/migrations/1_x.sql": "create table public.leak (id int);\n" }, expect: "no tiene" },
];

let failed = 0;
for (const c of cases) {
  const dir = mkdtempSync(join(tmpdir(), "guard-"));
  const files = c.empty ? c.files : { ...CLEAN, ...c.files };
  if (c.empty) mkdirSync(join(dir, "src"));
  for (const [f, body] of Object.entries(files)) {
    mkdirSync(dirname(join(dir, f)), { recursive: true });
    writeFileSync(join(dir, f), body);
  }
  const r = spawnSync(process.execPath, [guard], { cwd: dir, encoding: "utf8" });
  const out = `${r.stdout}${r.stderr}`;
  const ok = c.expect === null ? r.status === 0 : r.status !== 0 && out.includes(c.expect);
  if (!ok) {
    failed++;
    console.error(`sabotaje no cazado: ${c.name}\n${out.trim()}`);
  }
  rmSync(dir, { recursive: true, force: true });
}
if (failed) process.exit(1);
console.log(`guard-sabotage: ${cases.length} casos ok`);
