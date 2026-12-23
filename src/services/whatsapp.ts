/**
 * WhatsApp has two halves:
 *   1. "Chat with us" links (wa.me). These run in the browser and work today.
 *   2. The message after payment. In v2 the server sends it through Twilio once
 *      Razorpay confirms the payment. The Twilio auth token must never be in
 *      this code, so v1 only shows a preview of that message.
 *
 * The text below is the draft for the WhatsApp message template that has to be
 * approved before Twilio can send it.
 */
import { masterclass, site } from '../data/site'
import type { Product } from '../lib'

export const chatLink = (text = 'Hi PBR Global, I have a question about the tech masterclass.') =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`

export function afterPaymentMessage(product: Product, name: string): { text: string; button: string } {
  const first = name.trim().split(/\s+/)[0] || 'there'
  return product.kind === 'masterclass'
    ? {
        text: `Hi ${first}, your seat is booked for the PBR Global masterclass on ${masterclass.dateLabel} at ${masterclass.timeLabel}. Tap below to join our WhatsApp channel. We post the class link there.`,
        button: 'Join the channel',
      }
    : {
        text: `Hi ${first}, you are enrolled in the ${product.name}. ${product.when}. Tap below to join your batch group.`,
        button: 'Join the batch group',
      }
}
