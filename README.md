# PBR Global website, v1

React, TypeScript and Vite. No UI framework, plain CSS.

```
npm install
npm run dev        # local site
npm test           # form, finder and data checks
npm run build      # type-check, then build to dist/
```

Host `dist/` on any static host and send unknown paths to `index.html`.

## Where to change things

| What | File |
| --- | --- |
| Price, date, agenda, FAQ, contact number | `src/data/site.ts` |
| Tracks and syllabus | `src/data/tracks.ts` |
| Batch dates and fees | `src/data/batches.ts` |
| WhatsApp message text | `src/services/whatsapp.ts` |
| Terms, privacy, refunds (drafts) | `src/pages/Policy.tsx` |
| Brand colours | top of `src/styles/base.css` |

Dates, times, fees, agenda and syllabus are sample data.

## What is demo in v1

- Payment opens a demo dialog. No money moves.
- The WhatsApp message after payment is a preview. Nothing is sent.
- The channel button needs `VITE_WHATSAPP_CHANNEL_URL`.
- The "Chat on WhatsApp" links are real.

## What v2 needs

The Razorpay key secret and Twilio auth token cannot be in browser code, so going live needs three small serverless functions. The browser side of Razorpay is written in `src/services/payments.ts` but has not been run against a real account.

**POST /api/orders** receives `{ productId, buyer }`. Looks up the price on the server, creates a Razorpay order, returns `{ orderId, amount, currency }` with the amount in paise.

**POST /api/payments/verify** receives `{ razorpay_payment_id, razorpay_order_id, razorpay_signature }`. Checks the signature against the order id saved on the server. Returns 200 only if it matches.

**POST /api/webhooks/razorpay** receives `payment.captured`. Checks the webhook signature, records the buyer once, then sends the approved WhatsApp template through Twilio with the channel or batch group link. Sending from here means a buyer who closes the tab still gets the message.
