import "server-only";
import { createClient } from "@supabase/supabase-js";
import { publicEnv } from "@/lib/env";
import { serverSupabaseUrl } from "./config";

// Salta RLS. Solo para tareas de servidor que lo necesiten de verdad (webhooks, jobs).
// Único archivo autorizado a leer SUPABASE_SECRET_KEY (lo comprueba scripts/guard.mjs).
export function createAdminClient() {
  const secret = process.env.SUPABASE_SECRET_KEY;
  if (!secret) throw new Error("SUPABASE_SECRET_KEY no está definida");
  return createClient(serverSupabaseUrl(publicEnv().NEXT_PUBLIC_SUPABASE_URL), secret, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
