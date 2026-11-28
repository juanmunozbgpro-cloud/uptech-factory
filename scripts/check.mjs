#!/usr/bin/env node
// Juez único del proyecto. Mismo comando en local (Windows/Mac/Linux), en hooks y en CI.
// Uso: node scripts/check.mjs          comprobaciones rápidas
//      node scripts/check.mjs --prod   + build, auditoría, pruebas de base de datos (RLS) y e2e
// Imprime solo lo que falla (ahorra tokens). Exit 1 si algo falla.
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const prod = process.argv.includes("--prod");
const isWin = process.platform === "win32";
let failed = false;

function run(cmd, args) {
  return spawnSync(cmd, args, { cwd: root, encoding: "utf8", shell: isWin });
}
function has(cmd) {
  return run(isWin ? "where" : "which", [cmd]).status === 0;
}
function step(name, cmd, args) {
  const r = run(cmd, args);
  if (r.status === 0) {
    console.log(`ok    ${name}`);
  } else {
    failed = true;
    console.log(`FAIL  ${name}`);
    const out = `${r.stdout ?? ""}${r.stderr ?? ""}${r.error ? r.error.message : ""}`;
    out.trim().split("\n").slice(-25).forEach((l) => console.log(`      ${l}`));
  }
}

const pkgPath = join(root, "package.json");
const scripts = existsSync(pkgPath) ? JSON.parse(readFileSync(pkgPath, "utf8")).scripts ?? {} : {};
const npm = (s) => step(s, "npm", ["run", "-s", s]);

// 1. Secretos
if (has("gitleaks")) step("secrets", "gitleaks", ["detect", "--no-banner", "--redact", "--log-level", "error"]);
else console.log("skip  secrets (instala gitleaks)");

// 2. Node / TypeScript (se activan cuando el kit añade los scripts)
for (const s of ["typecheck", "lint", "test"]) if (scripts[s]) npm(s);

// 3. Python (si existe)
if (existsSync(join(root, "pyproject.toml"))) {
  if (has("ruff")) step("ruff", "ruff", ["check", "."]);
  if (has("pytest")) step("pytest", "pytest", ["-q"]);
}

// 4. Producción
if (prod) {
  if (scripts.build) npm("build");
  if (existsSync(join(root, "package-lock.json")))
    step("audit", "npm", ["audit", "--omit=dev", "--audit-level=high"]);
  if (scripts["test:db"]) npm("test:db");
  if (scripts.e2e) npm("e2e");
}

console.log(failed ? "check: hay fallos" : "check: todo en verde");
process.exit(failed ? 1 : 0);
