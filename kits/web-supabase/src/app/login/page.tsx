import { Suspense } from "react";
import { LoginForm } from "./login-form";

async function Form({ searchParams }: PageProps<"/login">) {
  const { next } = await searchParams;
  return <LoginForm next={typeof next === "string" ? next : "/app"} />;
}

export default function LoginPage(props: PageProps<"/login">) {
  return (
    <main className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center gap-6 p-8">
      <h1 className="text-2xl font-semibold">Iniciar sesión</h1>
      <Suspense>
        <Form {...props} />
      </Suspense>
    </main>
  );
}
