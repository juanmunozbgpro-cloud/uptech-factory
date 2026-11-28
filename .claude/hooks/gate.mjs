// Puerta al completar una tarea o terminar la sesión: scripts/check.mjs debe pasar.
// Exit 2 = la tarea no se marca completada / la sesión no termina hasta arreglarlo.
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join } from "node:path";

let input = {};
try { input = JSON.parse(readFileSync(0, "utf8") || "{}"); } catch {}
// Evita bucles en Stop: si ya bloqueamos una vez y sigue fallando, deja terminar.
if (input.stop_hook_active) process.exit(0);

const root = process.env.CLAUDE_PROJECT_DIR || process.cwd();
const r = spawnSync(process.execPath, [join(root, "scripts", "check.mjs")], { cwd: root, encoding: "utf8" });
if (r.status !== 0) {
  const out = `${r.stdout ?? ""}${r.stderr ?? ""}`.trim().split("\n").slice(-40).join("\n");
  process.stderr.write(`scripts/check falló. Arregla esto antes de dar la tarea por terminada:\n${out}\n`);
  process.exit(2);
}
process.exit(0);
