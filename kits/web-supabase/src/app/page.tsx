import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center gap-6 p-8">
      <h1 className="text-4xl font-semibold tracking-tight">Tu app</h1>
      <p className="text-muted">Base multitenant con Next.js y Supabase. Sustituye esta página por la de tu diseño.</p>
      <Link href="/app" className="w-fit rounded-md bg-primary px-4 py-2 text-primary-foreground">
        Entrar
      </Link>
    </main>
  );
}
