#!/usr/bin/env bash
# Lint rápido del archivo recién editado. Exit 2 = Claude ve el error y lo corrige.
set -uo pipefail
file=$(jq -r '.tool_input.file_path // empty')
[ -z "$file" ] || [ ! -f "$file" ] && exit 0
cd "${CLAUDE_PROJECT_DIR:-.}"

out=""; rc=0
case "$file" in
  *.ts|*.tsx|*.js|*.jsx|*.mjs)
    if [ -x node_modules/.bin/eslint ]; then out=$(node_modules/.bin/eslint --no-warn-ignored "$file" 2>&1) || rc=$?; fi ;;
  *.py)
    if command -v ruff >/dev/null; then out=$(ruff check "$file" 2>&1) || rc=$?; fi ;;
  *.sh|*/scripts/check)
    if command -v shellcheck >/dev/null; then out=$(shellcheck "$file" 2>&1) || rc=$?; fi ;;
esac

if [ "$rc" -ne 0 ]; then
  echo "Lint falló en $file:" >&2
  echo "$out" | tail -n 30 >&2
  exit 2
fi
exit 0
