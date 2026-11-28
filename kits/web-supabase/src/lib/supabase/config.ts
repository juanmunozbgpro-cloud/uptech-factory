// Nombre de cookie fijo: así navegador y servidor comparten sesión aunque el servidor
// hable con Supabase por otra dirección (p. ej. dentro de Docker).
export const AUTH_COOKIE = "sb-app-auth-token";

// URL de Supabase vista desde el servidor. En el contenedor de preview apunta a la red
// interna de Docker; en el resto de casos es la pública.
export function serverSupabaseUrl(publicUrl: string) {
  return process.env.SUPABASE_INTERNAL_URL || publicUrl;
}
