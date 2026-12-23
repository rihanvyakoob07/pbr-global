import { useEffect, useRef, useState } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { useTitle } from '../components/bits'
import { tracks } from '../data/tracks'
import { batchById } from '../data/batches'
import { inr, normalisePhone, productById, store, validateBuyer, type Buyer, type BuyerErrors } from '../lib'
import { pay, paymentMode } from '../services/payments'
import { site } from '../data/site'

const empty: Buyer = { name: '', phone: '', email: '', interest: '', optIn: false }

export default function Join() {
  const { productId } = useParams()
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const product = productById(productId)
  const isBatch = product.kind === 'batch'
  useTitle(isBatch ? `Enrol: ${product.name}` : 'Join the masterclass')

  const [buyer, setBuyer] = useState<Buyer>(() => {
    const saved = { ...empty, ...store.get<Buyer>('buyer') }
    return { ...saved, interest: batchById(productId)?.trackId || params.get('interest') || saved.interest }
  })
  const [errors, setErrors] = useState<BuyerErrors>({})
  const [problem, setProblem] = useState('')
  const [busy, setBusy] = useState(false)
  const form = useRef<HTMLFormElement>(null)

  useEffect(() => store.set('buyer', buyer), [buyer])

  const set = <K extends keyof Buyer>(k: K, v: Buyer[K]) => {
    setBuyer((b) => ({ ...b, [k]: v }))
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }))
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (busy) return
    const errs = validateBuyer(buyer)
    setErrors(errs)
    setProblem('')
    const first = Object.keys(errs)[0]
    if (first) {
      form.current?.querySelector<HTMLElement>(`[name=${first}]`)?.focus()
      return
    }
    setBusy(true)
    const clean = { ...buyer, name: buyer.name.trim(), email: buyer.email.trim(), phone: normalisePhone(buyer.phone)! }
    const r = await pay(product, clean)
    setBusy(false)
    if (r.status === 'paid') {
      store.set('order', { productId: product.id, name: clean.name, phone: clean.phone, paymentId: r.paymentId })
      navigate('/welcome', { replace: true })
    } else {
      setProblem(r.status === 'failed' ? r.message : 'You closed the payment window. Nothing was charged, and your details are still here.')
    }
  }

  const field = (k: 'name' | 'phone' | 'email', label: string, props: React.InputHTMLAttributes<HTMLInputElement>, hint?: string) => (
    <div className="field">
      <label htmlFor={`f-${k}`}>{label}</label>
      <input
        id={`f-${k}`}
        name={k}
        value={buyer[k]}
        onChange={(e) => set(k, e.target.value)}
        aria-invalid={!!errors[k]}
        aria-describedby={errors[k] || hint ? `h-${k}` : undefined}
        {...props}
      />
      {(errors[k] || hint) && <p id={`h-${k}`} className={errors[k] ? 'err' : 'hint'}>{errors[k] || hint}</p>}
    </div>
  )

  return (
    <div className="join">
      <div className="wrap join-in">
        <section className="order">
          <h1>{isBatch ? `Enrol in the ${product.name}` : 'Join the masterclass'}</h1>
          <p>{product.when}</p>
          <p className="price">{inr(product.price)}</p>
          <ul className="fits">
            {(isBatch
              ? ['Live online classes', 'A WhatsApp group for your batch', 'A finished project to show employers']
              : ['One live hour with a trainer', 'Seven tech careers in plain language', 'Access to the PBR Global WhatsApp channel']
            ).map((x) => <li key={x}>{x}</li>)}
          </ul>
        </section>
        <form ref={form} onSubmit={submit} noValidate>
          {field('name', 'Full name', { autoComplete: 'name' })}
          {field('phone', 'WhatsApp number', { type: 'tel', inputMode: 'tel', autoComplete: 'tel', placeholder: '98765 43210' }, 'We send your class link here.')}
          {field('email', 'Email', { type: 'email', inputMode: 'email', autoComplete: 'email' }, 'For your payment receipt.')}
          {!isBatch && (
            <div className="field">
              <label htmlFor="f-interest">Which track interests you? (optional)</label>
              <select id="f-interest" name="interest" value={buyer.interest} onChange={(e) => set('interest', e.target.value)}>
                <option value="">I am not sure yet</option>
                {tracks.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
              </select>
            </div>
          )}
          <div className="field">
            <label className="check">
              <input type="checkbox" name="optIn" checked={buyer.optIn} onChange={(e) => set('optIn', e.target.checked)} aria-invalid={!!errors.optIn} aria-describedby={errors.optIn ? 'h-optIn' : undefined} />
              <span>{site.name} can message me on WhatsApp about this class.</span>
            </label>
            {errors.optIn && <p id="h-optIn" className="err">{errors.optIn}</p>}
          </div>
          {problem && <p className="problem" role="alert">{problem}</p>}
          <button className="btn red big" disabled={busy}>{busy ? 'Waiting for payment' : `Pay ${inr(product.price)}`}</button>
          <p className="hint">
            {paymentMode === 'mock' ? 'Demo version. No money is taken.' : 'Payment is handled by Razorpay. We never see your card or UPI PIN.'}
          </p>
        </form>
      </div>
    </div>
  )
}
