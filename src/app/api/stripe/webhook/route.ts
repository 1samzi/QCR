import { getStripe } from "@/lib/stripe";
import { getOrder } from "@/lib/orders";
import { receiptEmail, sendEmail } from "@/lib/email";
import { formatCAD } from "@/lib/money";

// Stripe webhook. Point a Stripe webhook endpoint at /api/stripe/webhook with the
// checkout.session.completed and checkout.session.async_payment_succeeded events.
export async function POST(request: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) return new Response("Webhook secret not configured", { status: 500 });

  const signature = request.headers.get("stripe-signature");
  if (!signature) return new Response("Missing signature", { status: 400 });

  const stripe = getStripe();
  const payload = await request.text();
  let event;
  try {
    event = await stripe.webhooks.constructEventAsync(payload, signature, secret);
  } catch (err) {
    console.error("[webhook] signature verification failed", err);
    return new Response("Invalid signature", { status: 400 });
  }

  if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") {
    const session = event.data.object;
    if (session.payment_status !== "paid" || !session.metadata?.order_number) {
      return Response.json({ received: true, skipped: true });
    }
    if (session.metadata.receipt_sent === "true") return Response.json({ received: true, duplicate: true });

    const order = await getOrder(session.id);
    if (!order) return new Response("Order not found", { status: 500 });

    try {
      const receipt = receiptEmail(order);
      await sendEmail({ to: order.customer.email, ...receipt });

      const adminTo = process.env.ADMIN_EMAIL;
      if (adminTo) {
        await sendEmail({
          to: adminTo,
          replyTo: order.customer.email,
          subject: `New order ${order.orderNumber}: ${formatCAD(order.total)} (${order.fulfilmentLabel})`,
          text: `${order.customer.name} | ${order.customer.email} | ${order.customer.phone}\n\n${receipt.text}`,
          html: receipt.html,
        });
      }
      // Mark the session so Stripe retries don't send a second receipt.
      await stripe.checkout.sessions.update(session.id, { metadata: { receipt_sent: "true" } });
    } catch (err) {
      console.error("[webhook] failed to send receipt", err);
      return new Response("Email failed", { status: 500 }); // Stripe will retry
    }
  }

  return Response.json({ received: true });
}
