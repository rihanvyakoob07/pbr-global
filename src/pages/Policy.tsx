import { useParams } from 'react-router-dom'
import { useTitle } from '../components/bits'
import { site } from '../data/site'
import { chatLink } from '../services/whatsapp'
import NotFound from './NotFound'

/** DRAFT text for PBR Global to review with an adviser before launch. */
const policies: Record<string, { title: string; body: [string, string][] }> = {
  terms: {
    title: 'Terms',
    body: [
      ['What you are buying', 'The masterclass fee covers one seat in one live online session. Batch fees cover the batch named at checkout. They are separate purchases.'],
      ['Your seat', 'A seat is for one person. Please do not share class links or record sessions without permission.'],
      ['Schedule changes', 'If we need to move a session, we will tell you on WhatsApp and offer the next available date.'],
      ['Results', 'We teach skills and give feedback on your work. We do not promise a job, a salary or a certification result.'],
    ],
  },
  privacy: {
    title: 'Privacy',
    body: [
      ['What we collect', 'Your name, WhatsApp number, email and the track you are interested in. We also keep a record of what you bought.'],
      ['Why we use it', 'To book your seat, send class details and answer your questions. We message you on WhatsApp only if you agree at checkout.'],
      ['Who else handles it', 'Razorpay processes your payment. Twilio and WhatsApp deliver our messages. We do not store card or UPI details.'],
      ['Your choices', 'Message us at any time to see, correct or delete your details, or to stop WhatsApp messages.'],
    ],
  },
  refunds: {
    title: 'Refunds',
    body: [
      ['If we cancel', 'You get a full refund or a seat on the next date, whichever you prefer.'],
      ['Masterclass', 'Terms for refunds on the masterclass fee are to be confirmed by PBR Global.'],
      ['Batches', 'Terms for refunds on batch fees are to be confirmed by PBR Global.'],
      ['How to ask', 'Send us your payment ID on WhatsApp. It is on your confirmation page.'],
    ],
  },
}

export default function Policy() {
  const { slug } = useParams()
  const p = policies[slug ?? '']
  useTitle(p?.title ?? 'Page not found')
  if (!p) return <NotFound />
  return (
    <article className="wrap block narrow policy">
      <h1>{p.title}</h1>
      <p className="note">Draft for PBR Global to review before launch.</p>
      {p.body.map(([h, t]) => (
        <section key={h}><h2>{h}</h2><p>{t}</p></section>
      ))}
      <p>Contact: <a href={chatLink()} target="_blank" rel="noreferrer">WhatsApp {site.whatsappDisplay}</a></p>
    </article>
  )
}
