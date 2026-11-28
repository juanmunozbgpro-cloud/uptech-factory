#!/usr/bin/env node
// Deja listo el entorno local sin intervención: Docker, Supabase y .env.local.
// Nunca imprime claves: las escribe directamente en .env.local.
// Uso: node scripts/dev-env.mjs   (lo llaman `npm run dev`, `npm run preview` y los tests e2e)
import { execSync, spawnSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const isWin = process.platform === "win32";
const sh = (cmd, opts = {}) => spawnSync(cmd, { shell: true, encoding: "utf8", cwd: root, ...opts });

export function projectId() {
  const cfg = readFileSync(join(root, "supabase", "config.jsonc"), "utf8");
  return cfg.match(/"project_id"\s*:\s*"([^"]+)"/)[1];
}

function ensureDocker() {
  if (sh("docker info").status === 0) return;
  if (isWin) {
    console.log("Docker no está corriendo: abriendo Docker Desktop…");
    sh('start "" "C:\\Program Files\\Docker\\Docker\\Docker Desktop.exe"');
  } else if (process.platform === "darwin") {
    console.log("Docker no está corriendo: abriendo Docker Desktop…");
    sh("open -a Docker");
  }
  for (let i = 0; i < 60; i++) {
    if (sh("docker info").status === 0) return;
    execSync(isWin ? "ping -n 3 127.0.0.1 >NUL" : "sleep 2");
  }
  throw new Error("Docker no respondió en 2 minutos. Abre Docker Desktop y vuelve a intentarlo.");
}

function supabaseStatus() {
  const r = sh("npx supabase status -o env");
  if (r.status !== 0) return null;
  return Object.fromEntries(
    [...r.stdout.matchAll(/^([A-Z_]+)="?([^"\n]*)"?$/gm)].map((m) => [m[1], m[2]]),
  );
}

export function ensureSupabase() {
  ensureDocker();
  let s = supabaseStatus();
  if (!s) {
    console.log("Arrancando Supabase local (la primera vez descarga imágenes y tarda unos minutos)…");
    const r = sh("npx supabase start", { stdio: "inherit" });
    if (r.status !== 0) throw new Error("No se pudo arrancar Supabase. Revisa que Docker Desktop tenga memoria suficiente.");
    s = supabaseStatus();
  }
  return s;
}

export function writeEnvLocal(s, siteUrl = "http://localhost:3000") {
  const managed = {
    NEXT_PUBLIC_SUPABASE_URL: s.API_URL,
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: s.PUBLISHABLE_KEY || s.ANON_KEY,
    NEXT_PUBLIC_SITE_URL: siteUrl,
    SUPABASE_SECRET_KEY: s.SECRET_KEY || s.SERVICE_ROLE_KEY,
    MAILPIT_URL: s.MAILPIT_URL || s.INBUCKET_URL || "http://127.0.0.1:54324",
  };
  const file = join(root, ".env.local");
  const START = "# >>> gestionado por scripts/dev-env.mjs (no editar)";
  const END = "# <<< fin";
  const prev = existsSync(file) ? readFileSync(file, "utf8") : "";
  const user = prev.replace(new RegExp(`${START}[\\s\\S]*?${END}\\n?`), "").trim();
  const block = [START, ...Object.entries(managed).map(([k, v]) => `${k}=${v}`), END].join("\n");
  writeFileSync(file, `${block}\n${user ? `\n${user}\n` : ""}`);
  return managed;
}

if (import.meta.url === `file://${process.argv[1]}` || process.argv[1]?.endsWith("dev-env.mjs")) {
  try {
    const s = ensureSupabase();
    const env = writeEnvLocal(s);
    console.log(`Listo.
  Supabase API:     ${env.NEXT_PUBLIC_SUPABASE_URL}
  Supabase Studio:  ${s.STUDIO_URL ?? "http://127.0.0.1:54323"}
  Correos (Mailpit): ${env.MAILPIT_URL}   <- aquí llegan los enlaces de acceso
  .env.local actualizado (las claves no se muestran).`);
  } catch (e) {
    console.error(e.message);
    process.exit(1);
  }
}
