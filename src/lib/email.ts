import "server-only";
import { formatCAD } from "./money";
import type { Order } from "./orders";
import { partner, site } from "./site";

/**
 * Sends email through Resend (https://resend.com) when RESEND_API_KEY and EMAIL_FROM are set.
 * Without them, the email is logged to the server console so local testing still works.
 */
export async function sendEmail(msg: { to: string; subject: string; html: string; text: string; replyTo?: string }) {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  if (!key || !from) {
    console.info(`[email:not-configured] To: ${msg.to}\nSubject: ${msg.subject}\n\n${msg.text}`);
    return { sent: false };
  }
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: [msg.to], subject: msg.subject, html: msg.html, text: msg.text, reply_to: msg.replyTo }),
  });
  if (!res.ok) throw new Error(`Email failed: ${res.status} ${await res.text()}`);
  return { sent: true };
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function itemLine(it: Order["items"][number]) {
  const custom = it.custom ? ` | Name: ${it.nameOnBack} | Number: ${it.number} | FINAL SALE` : "";
  return `${it.quantity} x ${it.productName} | Size ${it.size}${custom} | ${formatCAD(it.lineSubtotal)}`;
}

export function receiptEmail(order: Order) {
  const subject = `Your ${site.name} order ${order.orderNumber}`;
  const ready = "We'll email you when your order is ready at Godspeed.";
  const text = [
    `Thanks for your order, ${order.customer.name}!`,
    "",
    `Order number: ${order.orderNumber}`,
    `Fulfilment: ${order.fulfilmentLabel} (${partner.name}, ${partner.address})`,
    "",
    ...order.items.map(itemLine),
    "",
    `Subtotal: ${formatCAD(order.subtotal)}`,
    `GST (5%): ${formatCAD(order.gst)}`,
    `PST (6%): ${formatCAD(order.pst)}`,
    `Total: ${formatCAD(order.total)} CAD`,
    "",
    ready,
    site.leadTimeNote,
    "",
    `GST registration number: ${site.gstNumber}`,
    `Refund policy: ${site.url}/policies`,
  ].join("\n");

  const rows = order.items
    .map(
      (it) => `<tr>
  <td style="padding:8px 0;border-bottom:1px solid #CFCFCD">
    <strong>${it.quantity} x ${esc(it.productName)}</strong><br>Size ${esc(it.size)}
    ${it.custom ? `<br>Name: <strong>${esc(it.nameOnBack)}</strong> &middot; Number: <strong>${esc(it.number)}</strong><br><span style="background:#111;color:#fff;padding:1px 6px;font-size:11px;text-transform:uppercase">Final sale</span>` : ""}
  </td>
  <td style="padding:8px 0;border-bottom:1px solid #CFCFCD;text-align:right;vertical-align:top">${formatCAD(it.lineSubtotal)}</td>
</tr>`,
    )
    .join("");
  const line = (label: string, v: number, bold = false) =>
    `<tr><td style="padding:4px 0;${bold ? "font-weight:bold;font-size:18px;border-top:2px solid #111;padding-top:10px" : ""}">${label}</td><td style="padding:4px 0;text-align:right;${bold ? "font-weight:bold;font-size:18px;border-top:2px solid #111;padding-top:10px" : ""}">${formatCAD(v)}</td></tr>`;

  const html = `<!doctype html><html><body style="margin:0;background:#fff;font-family:Arial,Helvetica,sans-serif;color:#111">
<div style="background:#111;color:#fff;padding:24px;text-align:center">
  <img src="${site.url}/crest-light.png" width="96" height="96" alt="${esc(site.name)} crest" style="display:block;margin:0 auto 8px">
  <div style="font-size:24px;font-weight:bold;letter-spacing:1px;text-transform:uppercase">${esc(site.name)}</div>
</div>
<div style="max-width:560px;margin:0 auto;padding:24px">
  <h1 style="text-transform:uppercase;font-size:24px;margin:0 0 8px">Thanks, ${esc(order.customer.name)}!</h1>
  <p style="margin:0 0 16px">Order number <strong>${esc(order.orderNumber)}</strong></p>
  <p style="margin:0 0 16px"><strong>Fulfilment:</strong> ${esc(order.fulfilmentLabel)}<br>${esc(partner.name)}, ${esc(partner.address)}</p>
  <table style="width:100%;border-collapse:collapse;margin-bottom:16px">${rows}</table>
  <table style="width:100%;border-collapse:collapse">
    ${line("Subtotal", order.subtotal)}${line("GST (5%)", order.gst)}${line("PST (6%)", order.pst)}${line("Total (CAD)", order.total, true)}
  </table>
  <p style="margin:24px 0 8px;font-weight:bold">${ready}</p>
  <p style="margin:0 0 16px;color:#555;font-size:14px">${esc(site.leadTimeNote)}</p>
  <p style="margin:0;color:#555;font-size:12px">GST registration number: ${esc(site.gstNumber)}<br>
  Refund policy: <a href="${site.url}/policies" style="color:#111">${site.url}/policies</a></p>
</div></body></html>`;
  return { subject, text, html };
}
