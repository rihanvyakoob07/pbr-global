import { useEffect, useRef, useState } from 'react'
import { inr, type Product } from '../lib'
import { paymentMode, registerMock, type PaymentResult } from '../services/payments'

type Pending = { product: Product; resolve: (r: PaymentResult) => void }

/** Stands in for Razorpay in v1. It collects nothing and is clearly marked as a demo. */
export default function MockPayment() {
  const ref = useRef<HTMLDialogElement>(null)
  const [pending, setPending] = useState<Pending | null>(null)

  useEffect(() => {
    if (paymentMode !== 'mock') return
    registerMock((product) => new Promise((resolve) => setPending({ product, resolve })))
    return () => registerMock(null)
  }, [])

  useEffect(() => {
    if (pending) ref.current?.showModal()
  }, [pending])

  const finish = (r: PaymentResult) => {
    ref.current?.close()
    pending?.resolve(r)
    setPending(null)
  }

  return (
    <dialog ref={ref} className="demo-pay" aria-labelledby="demo-title" onCancel={(e) => { e.preventDefault(); finish({ status: 'cancelled' }) }}>
      {pending && (
        <>
          <h2 id="demo-title">Demo payment</h2>
          <p>Razorpay opens here in the live site. This version takes no money and asks for no card or UPI details.</p>
          <dl>
            <dt>{pending.product.name}</dt>
            <dd>{inr(pending.product.price)}</dd>
          </dl>
          <button type="button" className="btn red" onClick={() => finish({ status: 'paid', paymentId: 'demo_' + Math.random().toString(36).slice(2, 10) })}>
            Simulate a successful payment
          </button>
          <button type="button" className="btn line" onClick={() => finish({ status: 'failed', message: 'The payment did not go through, so your seat is not booked yet. Try again or use another method.' })}>
            Simulate a failed payment
          </button>
          <button type="button" className="text" onClick={() => finish({ status: 'cancelled' })}>Close</button>
        </>
      )}
    </dialog>
  )
}
