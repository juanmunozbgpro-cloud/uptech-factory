// Lee los correos que Supabase local envía a Mailpit (enlaces de acceso).
const base = () => process.env.MAILPIT_URL ?? "http://127.0.0.1:54324";

export async function latestLinkFor(email: string, timeoutMs = 20_000): Promise<string> {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    const res = await fetch(`${base()}/api/v1/search?query=${encodeURIComponent(`to:"${email}"`)}`);
    const { messages = [] } = (await res.json()) as { messages?: { ID: string }[] };
    if (messages.length) {
      const msg = (await (await fetch(`${base()}/api/v1/message/${messages[0].ID}`)).json()) as { HTML?: string; Text?: string };
      const body = `${msg.HTML ?? ""} ${msg.Text ?? ""}`;
      const link = body.match(/https?:\/\/[^\s"'<>]+\/auth\/v1\/verify[^\s"'<>]+/)?.[0];
      if (link) return link.replaceAll("&amp;", "&");
    }
    await new Promise((r) => setTimeout(r, 1000));
  }
  throw new Error(`No llegó el enlace de acceso para ${email} a Mailpit`);
}
