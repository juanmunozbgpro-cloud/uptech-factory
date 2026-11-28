// Lint rápido del archivo recién editado. Exit 2 = Claude ve el error y lo corrige.
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const input = JSON.parse(readFileSync(0, "utf8") || "{}");
const file = input.tool_input?.file_path;
if (!file || !existsSync(file)) process.exit(0);

const root = process.env.CLAUDE_PROJECT_DIR || process.cwd();
// Sin shell: con shell en Windows los argumentos se concatenan sin comillas y una
// ruta con espacios ("C:\Users\Juan Munoz\...") llega partida. Por eso se lanza el
// JS de eslint con node directamente, y ruff (un .exe) sin shell.
const eslint = join(root, "node_modules", "eslint", "bin", "eslint.js");

let r = null;
if (/\.(m?[jt]sx?)$/.test(file) && existsSync(eslint)) {
  r = spawnSync(process.execPath, [eslint, "--no-warn-ignored", file], { cwd: root, encoding: "utf8" });
} else if (/\.py$/.test(file)) {
  r = spawnSync("ruff", ["check", file], { cwd: root, encoding: "utf8" });
  if (r.error) r = null; // ruff no instalado
}

if (r && r.status !== 0) {
  const out = `${r.stdout ?? ""}${r.stderr ?? ""}`.trim().split("\n").slice(-30).join("\n");
  process.stderr.write(`Lint falló en ${file}:\n${out}\n`);
  process.exit(2);
}
process.exit(0);
