// Lint rápido del archivo recién editado. Exit 2 = Claude ve el error y lo corrige.
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const input = JSON.parse(readFileSync(0, "utf8") || "{}");
const file = input.tool_input?.file_path;
if (!file || !existsSync(file)) process.exit(0);

const root = process.env.CLAUDE_PROJECT_DIR || process.cwd();
const isWin = process.platform === "win32";
const eslint = join(root, "node_modules", ".bin", isWin ? "eslint.cmd" : "eslint");

let r = null;
if (/\.(m?[jt]sx?)$/.test(file) && existsSync(eslint)) {
  r = spawnSync(eslint, ["--no-warn-ignored", file], { cwd: root, encoding: "utf8", shell: isWin });
} else if (/\.py$/.test(file)) {
  r = spawnSync("ruff", ["check", file], { cwd: root, encoding: "utf8", shell: isWin });
  if (r.error) r = null; // ruff no instalado
}

if (r && r.status !== 0) {
  const out = `${r.stdout ?? ""}${r.stderr ?? ""}`.trim().split("\n").slice(-30).join("\n");
  process.stderr.write(`Lint falló en ${file}:\n${out}\n`);
  process.exit(2);
}
process.exit(0);
