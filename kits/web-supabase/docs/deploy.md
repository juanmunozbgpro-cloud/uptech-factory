# Despliegue (una sola vez por app)

Lo hace la persona, no el agente: toca producción y credenciales reales.

## 1. Supabase de producción
1. Crea un proyecto en supabase.com (región cercana a tus usuarios).
2. En tu máquina: `npx supabase login`, `npx supabase link --project-ref <ref>`, `npx supabase db push` para aplicar las migraciones.
3. Authentication → URL Configuration: Site URL = tu dominio; añade `https://tu-dominio/**` en Redirect URLs.
4. Google (opcional): Authentication → Providers → Google, con el Client ID y Secret de Google Cloud.
5. Copia la URL del proyecto, la publishable key y la secret key (Project Settings → API).

## 2. EasyPanel
1. Nuevo servicio App → origen GitHub → este repo, rama `main`, build con Dockerfile.
2. Build args: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `NEXT_PUBLIC_SITE_URL` (tu dominio con https).
3. Variables de entorno: `SUPABASE_SECRET_KEY`.
4. Puerto 3000, dominio y HTTPS. Activa el despliegue automático al hacer push a main.
5. Comprueba `https://tu-dominio/api/health`.

## 3. Cada cambio posterior
Se fusiona el PR en main → EasyPanel despliega solo. Las migraciones nuevas se aplican con `npx supabase db push` antes de fusionar.
