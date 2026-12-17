import { sendEmail } from "@/lib/email";
import { site } from "@/lib/site";

export async function POST(request: Request) {
  let data: Record<string, unknown>;
  try {
    data = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real people leave this hidden field empty.
  if (typeof data.company === "string" && data.company.trim()) return Response.json({ ok: true });

  const name = String(data.name ?? "").trim().slice(0, 100);
  const email = String(data.email ?? "").trim().slice(0, 120);
  const message = String(data.message ?? "").trim().slice(0, 5000);
  if (!name || !message) return Response.json({ error: "Please fill in your name and message." }, { status: 400 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return Response.json({ error: "Please enter a valid email." }, { status: 400 });

  const to = process.env.CONTACT_TO_EMAIL || process.env.ADMIN_EMAIL;
  const text = `From: ${name} <${email}>\n\n${message}`;
  try {
    if (to) {
      await sendEmail({ to, replyTo: email, subject: `${site.name} website message from ${name}`, text, html: `<pre style="font-family:inherit;white-space:pre-wrap">${text.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]!)}</pre>` });
    } else {
      console.info(`[contact:no-recipient-configured]\n${text}`);
    }
  } catch (err) {
    console.error("[contact] email failed", err);
    return Response.json({ error: "Sorry, your message couldn't be sent. Please DM us on Instagram." }, { status: 502 });
  }
  return Response.json({ ok: true });
}
