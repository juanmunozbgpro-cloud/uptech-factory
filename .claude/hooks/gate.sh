#!/usr/bin/env bash
# Puerta al completar una tarea o terminar la sesión: scripts/check debe pasar.
# Exit 2 = la tarea no se marca completada / la sesión no termina hasta arreglarlo.
set -uo pipefail
input=$(cat)
# Evita bucles infinitos en Stop: si ya bloqueamos una vez y sigue fallando, deja terminar.
[ "$(echo "$input" | jq -r '.stop_hook_active // false')" = "true" ] && exit 0
cd "${CLAUDE_PROJECT_DIR:-.}"

if ! out=$(scripts/check 2>&1); then
  echo "scripts/check falló. Arregla esto antes de dar la tarea por terminada:" >&2
  echo "$out" | tail -n 40 >&2
  exit 2
fi
exit 0
