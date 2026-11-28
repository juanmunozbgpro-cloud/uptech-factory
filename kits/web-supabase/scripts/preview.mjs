#!/usr/bin/env node
// Construye la imagen de producción y la ejecuta en Docker contra el Supabase local.
// Es la misma imagen que se despliega en EasyPanel.
// Uso: node scripts/preview.mjs          -> http://localhost:3100
//      node scripts/preview.mjs --down   -> detiene el contenedor
import { spawnSync } from "node:child_process";
import { ensureSupabase, projectId } from "./dev-env.mjs";

const run = (args, env) => spawnSync("docker", ["compose", ...args], { stdio: "inherit", env: { ...process.env, ...env } });

if (process.argv.includes("--down")) {
  process.exit(run(["down"]).status ?? 1);
}

const s = ensureSupabase();
const id = projectId();
const env = {
  NEXT_PUBLIC_SUPABASE_URL: s.API_URL,
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: s.PUBLISHABLE_KEY || s.ANON_KEY,
  NEXT_PUBLIC_SITE_URL: "http://localhost:3100",
  SUPABASE_SECRET_KEY: s.SECRET_KEY || s.SERVICE_ROLE_KEY,
  SUPABASE_INTERNAL_URL: `http://supabase_kong_${id}:8000`,
  SUPABASE_NETWORK: `supabase_network_${id}`,
};
console.log("Construyendo la imagen de producción y arrancando el contenedor…");
const r = run(["up", "--build", "--detach", "--wait"], env);
if (r.status !== 0) {
  spawnSync("docker", ["compose", "logs", "--tail", "50"], { stdio: "inherit", env: { ...process.env, ...env } });
  process.exit(1);
}
console.log("Preview de producción lista en http://localhost:3100 (detener: npm run preview:down)");
