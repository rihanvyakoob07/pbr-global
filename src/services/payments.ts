/**
 * Payments sit behind one function, pay(), with two modes:
 *   mock (v1)  opens the in-page demo dialog. No money moves.
 *   live (v2)  opens Razorpay Standard Checkout.
 *
 * Live mode needs two server endpoints, because the Razorpay key secret must
 * never reach the browser. The contract is in README.md. The browser sends a
 * product id, never a price: the server decides the amount.
 */
import { masterclass, site } from '../data/site'
import type { Buyer, Product } from '../lib'

export type PaymentResult = { status: 'paid'; paymentId: string } | { status: 'cancelled' } | { status: 'failed'; message: string }

export const paymentMode: 'mock' | 'live' = import.meta.env.VITE_PAYMENT_MODE === 'live' ? 'live' : 'mock'

const API = import.meta.env.VITE_API_BASE || '/api'

/* ---------- mock ---------- */
type MockHandler = (product: Product, buyer: Buyer) => Promise<PaymentResult>
let mockHandler: MockHandler | null = null
/** The demo dialog registers itself here. */
export const registerMock = (h: MockHandler | null) => {
  mockHandler = h
}

/* ---------- live ---------- */
type RazorpayResponse = { razorpay_payment_id: string; razorpay_order_id: string; razorpay_signature: string }
type RazorpayInstance = { open(): void; on(event: string, cb: (r: { error?: { description?: string } }) => void): void }
declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => RazorpayInstance
  }
}

function loadCheckout(): Promise<void> {
  if (window.Razorpay) return Promise.resolve()
  return new Promise((resolve, reject) => {
    const s = document.createElement('script')
    s.src = 'https://checkout.razorpay.com/v1/checkout.js'
    s.onload = () => resolve()
    s.onerror = () => reject(new Error('The payment window could not load. Check your connection and try again.'))
    document.head.append(s)
  })
}

async function post<T>(path: string, body: unknown): Promise<T> {
  const r = await fetch(API + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
  if (!r.ok) throw new Error('We could not reach the payment server. No money was taken. Try again in a minute.')
  return r.json()
}

async function payLive(product: Product, buyer: Buyer): Promise<PaymentResult> {
  await loadCheckout()
  const order = await post<{ orderId: string; amount: number; currency: string }>('/orders', { productId: product.id, buyer })
  return new Promise((resolve) => {
    let lastError = ''
    const rzp = new window.Razorpay!({
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      order_id: order.orderId,
      amount: order.amount,
      currency: order.currency,
      name: site.name,
      description: product.name,
      prefill: { name: buyer.name, email: buyer.email, contact: '+91' + buyer.phone },
      theme: { color: '#d30607' },
      handler: async (res: RazorpayResponse) => {
        try {
          await post('/payments/verify', res)
          resolve({ status: 'paid', paymentId: res.razorpay_payment_id })
        } catch {
          resolve({
            status: 'failed',
            message: `Your payment went through but we could not confirm it yet. Do not pay again. Message us on WhatsApp with this ID: ${res.razorpay_payment_id}`,
          })
        }
      },
      modal: { ondismiss: () => resolve(lastError ? { status: 'failed', message: lastError } : { status: 'cancelled' }) },
    })
    // Razorpay keeps its window open after a failure so the buyer can retry.
    rzp.on('payment.failed', (r) => {
      lastError = r.error?.description || 'The payment did not go through. Try another method.'
    })
    rzp.open()
  })
}

export async function pay(product: Product, buyer: Buyer): Promise<PaymentResult> {
  try {
    if (paymentMode === 'live') return await payLive(product, buyer)
    if (!mockHandler) throw new Error('Demo payment is not ready. Reload the page.')
    return await mockHandler(product, buyer)
  } catch (e) {
    return { status: 'failed', message: e instanceof Error ? e.message : 'Something went wrong. Try again.' }
  }
}

export const calendarUrl =
  'https://calendar.google.com/calendar/render?action=TEMPLATE' +
  `&text=${encodeURIComponent('PBR Global: ' + masterclass.name)}` +
  `&dates=${masterclass.startUtc}/${masterclass.endUtc}` +
  `&details=${encodeURIComponent('The class link is posted in the PBR Global WhatsApp channel before we start.')}`
