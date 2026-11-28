#!/usr/bin/env bash
# Arranca Supabase local en CI y exporta sus claves como variables de la app.
set -euo pipefail
npx supabase start -x studio,imgproxy,vector,logflare,edge-runtime,supavisor
eval "$(npx supabase status -o env)"
{
  echo "NEXT_PUBLIC_SUPABASE_URL=${API_URL}"
  echo "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=${PUBLISHABLE_KEY:-$ANON_KEY}"
  echo "SUPABASE_SECRET_KEY=${SECRET_KEY:-$SERVICE_ROLE_KEY}"
} >> "$GITHUB_ENV"
