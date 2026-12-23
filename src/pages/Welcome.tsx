import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CalendarPlus, MessageCircle } from 'lucide-react'
import { WhatsAppBubble, useTitle } from '../components/bits'
import { site } from '../data/site'
import { inr, productById, store } from '../lib'
import { calendarUrl, paymentMode } from '../services/payments'
import { afterPaymentMessage, chatLink } from '../services/whatsapp'

type Order = { productId: string; name: string; phone: string; paymentId: string }

export default function Welcome() {
  const [order] = useState(() => store.get<Order>('order'))
  const [tapped, setTapped] = useState(false)
  useTitle(order ? 'Your seat is booked' : 'No booking found')

  if (!order) {
    return (
      <div className="wrap block narrow">
        <h1>No booking found on this device</h1>
        <p>If you have already paid, check WhatsApp for our message, or <a href={chatLink('Hi, I have paid but I cannot find my booking.')} target="_blank" rel="noreferrer">ask us to look it up</a>.</p>
        <Link to="/join" className="btn red">Join the masterclass</Link>
      </div>
    )
  }

  const p = productById(order.productId)
  const batch = p.kind === 'batch'
  const label = batch ? 'Join the batch group' : 'Join the WhatsApp channel'
  return (
    <div className="welcome">
      <div className="wrap welcome-in">
        <div>
          <h1>{batch ? 'You are enrolled' : 'Your seat is booked'}, {order.name.split(/\s+/)[0]}.</h1>
          <p className="lead">One more step: {batch ? 'join your batch group' : 'join the channel'}. That is where the class link is posted.</p>
          {site.channelUrl && !batch ? (
            <a href={site.channelUrl} target="_blank" rel="noreferrer" className="btn gold big"><MessageCircle aria-hidden="true" />{label}</a>
          ) : (
            <button type="button" className="btn gold big" onClick={() => setTapped(true)}><MessageCircle aria-hidden="true" />{label}</button>
          )}
          {tapped && <p role="status">This button opens your WhatsApp invite once the link is added to the settings.</p>}
          {!batch && <a className="cal" href={calendarUrl} target="_blank" rel="noreferrer"><CalendarPlus aria-hidden="true" />Add to Google Calendar</a>}
          <dl className="receipt">
            <dt>Booked</dt><dd>{p.name}</dd>
            <dt>When</dt><dd>{p.when}</dd>
            <dt>Paid</dt><dd>{inr(p.price)}{paymentMode === 'mock' && ' (demo, no money taken)'}</dd>
            <dt>Payment ID</dt><dd>{order.paymentId}</dd>
          </dl>
        </div>
        <div className="phone">
          <p>{paymentMode === 'mock' ? 'Preview: what we will send to' : 'We are sending this to'} +91 {order.phone}</p>
          <WhatsAppBubble {...afterPaymentMessage(p, order.name)} />
        </div>
      </div>
    </div>
  )
}
