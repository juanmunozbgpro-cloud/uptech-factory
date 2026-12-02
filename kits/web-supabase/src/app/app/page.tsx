import { Suspense } from "react";
import { redirect } from "next/navigation";
import { createClient, getUser } from "@/lib/supabase/server";
import { signOut } from "../login/actions";
import { createOrganization, createProject } from "./actions";

async function Dashboard() {
  const user = await getUser();
  if (!user) redirect("/login?next=/app");
  const supabase = await createClient();
  const { data: orgs } = await supabase
    .from("organizations")
    .select("id, name, projects(id, name)")
    .order("created_at");

  return (
    <>
      <header className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-2xl font-semibold">Tus organizaciones</h1>
        <form action={signOut}>
          <button className="text-sm text-muted underline">Salir ({user.email})</button>
        </form>
      </header>

      {!orgs?.length && <p className="text-muted">Aún no tienes organizaciones. Crea la primera.</p>}

      {orgs?.map((org) => (
        <section key={org.id} className="flex flex-col gap-3 rounded-md border border-border p-4">
          <h2 className="font-medium">{org.name}</h2>
          <ul className="list-disc pl-5 text-sm">
            {org.projects.length ? org.projects.map((p) => <li key={p.id}>{p.name}</li>) : <li className="list-none -ml-5 text-muted">Sin proyectos.</li>}
          </ul>
          <form action={createProject} className="flex gap-2">
            <input type="hidden" name="orgId" value={org.id} />
            <input name="name" required maxLength={120} placeholder="Nuevo proyecto"
              className="min-w-0 flex-1 rounded-md border border-border bg-transparent px-3 py-1.5 text-sm" />
            <button className="rounded-md bg-primary px-3 py-1.5 text-sm text-primary-foreground">Añadir</button>
          </form>
        </section>
      ))}

      <form action={createOrganization} className="flex gap-2">
        <input name="name" required maxLength={120} placeholder="Nueva organización"
          className="min-w-0 flex-1 rounded-md border border-border bg-transparent px-3 py-2" />
        <button className="rounded-md bg-primary px-4 py-2 text-primary-foreground">Crear</button>
      </form>
    </>
  );
}

export default function AppPage() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-6 p-8">
      <Suspense fallback={<p className="text-muted">Cargando…</p>}>
        <Dashboard />
      </Suspense>
    </main>
  );
}
