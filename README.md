# Queen City Roundnet

Club website and shop for Queen City Roundnet, a registered roundnet (Spikeball) club in Regina, Saskatchewan.

Built with Next.js 16 (App Router) and Tailwind CSS v4. Payments through Stripe Checkout (CAD, GST 5% + PST 6%).

## Quick start

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

The site runs without any keys. Checkout shows a "payments aren't set up" message until `STRIPE_SECRET_KEY` is set.

## Where to edit things

| What | File |
| --- | --- |
| Products, prices (cents, before tax), images, size guide | `src/data/products.ts` |
| Events | `src/data/events.ts` |
| Club photos (files, alt text, crop position) | `src/assets/photos/`, `src/data/photos.ts` |
| Club info, socials, off-season message, lead-time note, Godspeed address, GST number | `src/lib/site.ts` |
| Refund policy text | `src/components/refund-policy.tsx` |
| Tax rates and rounding | `src/lib/money.ts` |
| Colours and fonts | `src/app/globals.css`, `src/app/layout.tsx` |

## Stripe (test mode)

1. Get test keys from https://dashboard.stripe.com/test/apikeys and set `STRIPE_SECRET_KEY` in `.env.local`.
2. Taxes: on the first checkout the app finds or creates two exclusive tax-rate objects in your Stripe account (GST 5%, PST 6%) and applies both to every line item. To use rates you already have, set `STRIPE_TAX_RATE_GST` and `STRIPE_TAX_RATE_PST`.
3. Each line item stores `product_id`, `size`, `custom`, `name_on_back` and `number` as product metadata. The order number, customer name, phone and fulfilment choice are stored as session (and payment) metadata, so they show up on the order in the Stripe dashboard.
4. Webhook (sends the email receipt):
   - Locally: `stripe listen --forward-to localhost:3000/api/stripe/webhook`, then copy the `whsec_...` into `STRIPE_WEBHOOK_SECRET`.
   - In production: add an endpoint at `https://your-domain/api/stripe/webhook` for `checkout.session.completed` and `checkout.session.async_payment_succeeded`.
5. Test card: `4242 4242 4242 4242`, any future date, any CVC.

Prices are always recalculated on the server from `src/data/products.ts`; the browser can't change what's charged.

## Email

Receipts and contact-form messages go through [Resend](https://resend.com) when `RESEND_API_KEY` and `EMAIL_FROM` are set. Without them, emails are printed to the server log. `ADMIN_EMAIL` gets a copy of each new order.

## Admin

`/admin` is protected by `ADMIN_PASSWORD`. It lists completed orders straight from Stripe (the same records the webhook receives), and exports:

- **Batch CSV**: paid items grouped by product, size, name and number, ready for the manufacturer in Pakistan.
- **Orders CSV**: one row per item with customer details and taxes.

## Deploy (Vercel)

1. Push the repo to GitHub and import it in Vercel (no extra config needed).
2. Add the environment variables from `.env.example`, with `NEXT_PUBLIC_SITE_URL` set to your real domain.
3. Add the Stripe webhook endpoint for your domain (see above).

Netlify also works with its Next.js runtime.

## TODO before launch

- [ ] Godspeed logo: `public/godspeed.png`
- [ ] Godspeed address: `partner.address` in `src/lib/site.ts`
- [ ] GST registration number: `site.gstNumber` in `src/lib/site.ts`
- [ ] Product photos: `public/products/*` (square), and fabric/fit copy in `src/data/products.ts`
- [ ] Size guide measurements in `src/data/products.ts`
- [ ] Event results
- [ ] Switch Stripe to live keys

## Crest

The crest source is `assets/crest-source.png`. Run `node scripts/process-crest.mjs` to regenerate:

- `public/crest.png`: transparent, original colours, for light backgrounds
- `public/crest-light.png`: transparent, white version for the black header, hero and footer
- `src/app/icon.png`, `src/app/apple-icon.png` and `public/og.png`

Other placeholder images were made with `node scripts/make-placeholders.mjs`.
