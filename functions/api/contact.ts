// Cloudflare Pages Function: forwards the contact form to a Discord webhook.
// Set DISCORD_WEBHOOK_URL in the Cloudflare Pages project settings.

interface Context {
  request: Request;
  env: { DISCORD_WEBHOOK_URL?: string };
}

const fail = (status: number, error: string) =>
  Response.json({ error }, { status });

const text = (value: unknown) =>
  typeof value === "string" ? value.trim() : "";

export async function onRequestPost({ request, env }: Context) {
  let body: Record<string, unknown> | null;
  try {
    body = await request.json();
  } catch {
    return fail(400, "Invalid request body.");
  }

  // Pretend it worked so bots don't learn about the honeypot
  if (body?.honeypot) return Response.json({ ok: true });

  const name = text(body?.name);
  const message = text(body?.message);
  if (!name) return fail(400, "Name is required.");
  if (name.length > 100) return fail(400, "Name exceeds 100 character limit.");
  if (!message) return fail(400, "Message is required.");
  if (message.length > 260)
    return fail(400, "Message exceeds 260 character limit.");

  if (!env.DISCORD_WEBHOOK_URL)
    return fail(500, "Contact form is not configured.");

  const sent = await fetch(env.DISCORD_WEBHOOK_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      embeds: [
        {
          title: "New Contact Form Message",
          color: 0x006cac,
          fields: [
            { name: "Name", value: name, inline: true },
            { name: "Message", value: message },
          ],
          timestamp: new Date().toISOString(),
        },
      ],
    }),
  }).then(
    res => res.ok,
    () => false,
  );

  return sent
    ? Response.json({ ok: true })
    : fail(502, "Failed to send message. Please try again.");
}
