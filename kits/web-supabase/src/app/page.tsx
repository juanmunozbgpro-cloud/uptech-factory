import Link from "next/link";
import { DevicePhone } from "@/components/showcase/devices";
import { Float, Reveal, Tilt } from "@/components/showcase/motion";

// Portada de ejemplo: sustitúyela por la del diseño. Muestra cómo usar la vitrina.
export default function Home() {
  return (
    <main className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-12 px-6 py-16 md:grid-cols-2">
      <Reveal className="flex flex-col gap-6">
        <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">Tu app, lista para producción.</h1>
        <p className="max-w-prose text-lg text-muted">
          Base multitenant con Next.js y Supabase. Sustituye esta portada por la de tu diseño de Claude Design.
        </p>
        <Link href="/app" className="w-fit rounded-md bg-primary px-5 py-3 text-primary-foreground">
          Entrar
        </Link>
      </Reveal>

      <Reveal delay={150} className="flex justify-center">
        <Tilt>
          <Float>
            <DevicePhone label="La app en un celular: lista de organizaciones con sus proyectos">
              <div className="flex h-full flex-col gap-[4cqw] p-[7cqw] text-[5cqw]">
                <p className="text-[7cqw] font-semibold">Organizaciones</p>
                {["Organización Norte", "Organización Centro", "Organización Sur"].map((name, i) => (
                  <div key={name} className="rounded-md border border-border p-[4cqw]">
                    <p className="font-medium">{name}</p>
                    <p className="text-muted">{3 - i} proyectos</p>
                  </div>
                ))}
              </div>
            </DevicePhone>
          </Float>
        </Tilt>
      </Reveal>
    </main>
  );
}
