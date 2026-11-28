import "server-only";
import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";
import { publicEnv } from "@/lib/env";
import { AUTH_COOKIE, serverSupabaseUrl } from "./config";

// Cliente para Server Components, Server Actions y Route Handlers. Actúa como el usuario de la sesión.
export async function createClient() {
  const env = publicEnv();
  const cookieStore = await cookies();
  return createServerClient(serverSupabaseUrl(env.NEXT_PUBLIC_SUPABASE_URL), env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, {
    cookieOptions: { name: AUTH_COOKIE },
    cookies: {
      getAll: () => cookieStore.getAll(),
      setAll: (toSet) => {
        try {
          toSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
        } catch {
          // Llamado desde un Server Component: el proxy ya refresca la sesión.
        }
      },
    },
  });
}

// Usuario verificado (valida el JWT). Usar siempre esto para decisiones de acceso.
export async function getUser() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  return data?.claims ? { id: data.claims.sub, email: data.claims.email as string | undefined } : null;
}
