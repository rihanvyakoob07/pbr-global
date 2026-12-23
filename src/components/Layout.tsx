import { useEffect, useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { Menu, MessageCircle, X } from 'lucide-react'
import { masterclass, site } from '../data/site'
import { inr, store } from '../lib'
import { chatLink } from '../services/whatsapp'
import MockPayment from './MockPayment'
import Seal from './Seal'

const nav = [
  ['/#tracks', 'Tracks'],
  ['/#how', 'How it works'],
  ['/batches', 'Batches'],
  ['/#faq', 'Questions'],
]

export default function Layout() {
  const { pathname, hash, key } = useLocation()
  const [open, setOpen] = useState(false)
  const buying = pathname.startsWith('/join') || pathname.startsWith('/welcome')

  useEffect(() => {
    setOpen(false)
    store.set('path', pathname)
    const target = hash && document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView()
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash, key])

  return (
    <div className={buying ? 'app buying' : 'app'}>
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus() }}>
        Skip to content
      </a>
      <header className="top">
        <div className="wrap top-in">
          <Link to="/" className="brand" aria-label="PBR Global home">
            <Seal size={46} compact />
            <span className="wordmark"><b>PBR</b> <i>GLOBAL</i></span>
          </Link>
          <nav id="nav" className={open ? 'open' : ''} aria-label="Main">
            {nav.map(([to, label]) => (
              <Link key={to} to={to}>{label}</Link>
            ))}
          </nav>
          {!buying && <Link to="/join" className="btn red small">Join for {inr(masterclass.price)}</Link>}
          <button type="button" className="menu" aria-expanded={open} aria-controls="nav" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>

      <footer className="foot">
        <div className="wrap foot-in">
          <div className="foot-brand">
            <Seal size={132} />
            <p>Tech training for people who did not start in tech.</p>
          </div>
          <div>
            <h2>Learn</h2>
            <Link to="/#tracks">All tracks</Link>
            <Link to="/batches">Upcoming batches</Link>
            <Link to="/join">Masterclass</Link>
          </div>
          <div>
            <h2>Contact</h2>
            <a href={chatLink()} target="_blank" rel="noreferrer">WhatsApp <span className="nowrap">{site.whatsappDisplay}</span></a>
            <a href={`https://${site.domain}`} target="_blank" rel="noreferrer">{site.domain}</a>
          </div>
          <div>
            <h2>Policies</h2>
            <Link to="/policies/terms">Terms</Link>
            <Link to="/policies/privacy">Privacy</Link>
            <Link to="/policies/refunds">Refunds</Link>
          </div>
        </div>
        <p className="wrap foot-note">Version 1 for review. Dates, fees, agenda and syllabus are sample data.</p>
      </footer>

      {!buying && (
        <div className="bar">
          <a href={chatLink()} target="_blank" rel="noreferrer" className="chat" aria-label="Chat on WhatsApp" title="Chat on WhatsApp">
            <MessageCircle aria-hidden="true" />
          </a>
          <Link to="/join" className="btn red bar-buy">Join the masterclass for {inr(masterclass.price)}</Link>
        </div>
      )}
      <MockPayment />
    </div>
  )
}
