import { createBrowserClient } from "@supabase/ssr";
import { publicEnv } from "@/lib/env";
import { AUTH_COOKIE } from "./config";

// Cliente para componentes de navegador. Solo usa la clave publicable: la seguridad la pone RLS.
export function createClient() {
  const env = publicEnv();
  return createBrowserClient(env.NEXT_PUBLIC_SUPABASE_URL, env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, {
    cookieOptions: { name: AUTH_COOKIE },
  });
}
