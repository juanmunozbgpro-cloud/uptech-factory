"use client";

import { useActionState } from "react";
import { signInWithEmail, signInWithGoogle } from "./actions";

export function LoginForm({ next }: { next: string }) {
  const [state, action, pending] = useActionState(signInWithEmail, null);
  return (
    <div className="flex flex-col gap-4">
      <form action={action} className="flex flex-col gap-3">
        <input type="hidden" name="next" value={next} />
        <label className="flex flex-col gap-1 text-sm">
          Email
          <input name="email" type="email" required autoComplete="email"
            className="rounded-md border border-border bg-transparent px-3 py-2" />
        </label>
        <button disabled={pending} className="rounded-md bg-primary px-4 py-2 text-primary-foreground disabled:opacity-60">
          {pending ? "Enviando…" : "Recibir enlace de acceso"}
        </button>
        {state && "error" in state && <p role="alert" className="text-sm text-red-600">{state.error}</p>}
        {state && "sent" in state && <p className="text-sm text-muted">Revisa tu correo.</p>}
      </form>
      <form action={signInWithGoogle}>
        <input type="hidden" name="next" value={next} />
        <button className="w-full rounded-md border border-border px-4 py-2">Continuar con Google</button>
      </form>
    </div>
  );
}
