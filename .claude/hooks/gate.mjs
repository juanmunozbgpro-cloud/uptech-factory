// Puerta al completar una tarea o terminar la sesión: scripts/check.mjs debe pasar.
// Exit 2 = la tarea no se marca completada / la sesión no termina hasta arreglarlo.
// En Stop, si el repo está idéntico al último estado que pasó en verde, no repite el check.
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

let input = {};
try { input = JSON.parse(readFileSync(0, "utf8") || "{}"); } catch {}
// Evita bucles en Stop: si ya bloqueamos una vez y sigue fallando, deja terminar.
if (input.stop_hook_active) process.exit(0);

const root = process.env.CLAUDE_PROJECT_DIR || process.cwd();
const git = (...args) => spawnSync("git", args, { cwd: root, encoding: "utf8", maxBuffer: 1 << 28 });

// Huella del estado: commit + cambios + archivos nuevos. Sin git no hay huella y el check corre siempre.
function fingerprint() {
  const head = git("rev-parse", "HEAD");
  if (head.status !== 0) return null;
  const h = createHash("sha1").update(head.stdout).update(git("diff", "HEAD").stdout ?? "");
  // -z: nombres sin escapar (tildes, espacios). Se hashea el contenido, no el tamaño ni la fecha.
  for (const f of (git("ls-files", "-z", "-o", "--exclude-standard").stdout ?? "").split("\0").filter(Boolean)) {
    try { h.update(f).update(readFileSync(join(root, f))); } catch { h.update(`${f}:ilegible`); }
  }
  return h.digest("hex");
}
const gitDir = git("rev-parse", "--absolute-git-dir").stdout?.trim();
const stamp = gitDir ? join(gitDir, "gate-green") : null;
const state = stamp ? fingerprint() : null;

if (input.hook_event_name === "Stop" && state && existsSync(stamp) && readFileSync(stamp, "utf8") === state) process.exit(0);

const r = spawnSync(process.execPath, [join(root, "scripts", "check.mjs")], { cwd: root, encoding: "utf8" });
if (r.status !== 0) {
  const out = `${r.stdout ?? ""}${r.stderr ?? ""}`.trim().split("\n").slice(-40).join("\n");
  process.stderr.write(`scripts/check falló. Arregla esto antes de dar la tarea por terminada:\n${out}\n`);
  process.exit(2);
}
if (state) writeFileSync(stamp, state);
process.exit(0);
