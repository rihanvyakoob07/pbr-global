import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight, Plus } from 'lucide-react'
import TrackWheel from '../components/TrackWheel'
import { CodeLevel, WhatsAppBubble, useTitle } from '../components/bits'
import { agenda, faqs, masterclass } from '../data/site'
import { tracks } from '../data/tracks'
import { inr, productById, suggestTracks, type CodeAppetite, type Strength } from '../lib'
import { afterPaymentMessage, chatLink } from '../services/whatsapp'

const strengths: [Strength, string][] = [
  ['words', 'Writing and ideas'],
  ['numbers', 'Numbers and Excel'],
  ['people', 'Organising people'],
  ['puzzles', 'Solving puzzles'],
  ['making', 'Making things'],
]
const appetites: [CodeAppetite, string][] = [
  ['none', 'No, thank you'],
  ['some', 'A bit is fine'],
  ['lots', 'Yes, teach me'],
]

function Finder() {
  const [strength, setStrength] = useState<Strength>('numbers')
  const [code, setCode] = useState<CodeAppetite>('some')
  const picks = suggestTracks(strength, code)
  return (
    <section className="finder">
      <div className="wrap finder-in">
        <div>
          <h2>Not sure which one? Answer two questions.</h2>
          <fieldset>
            <legend>What are you good at?</legend>
            <div className="chips">
              {strengths.map(([v, label]) => (
                <label key={v}>
                  <input type="radio" name="strength" checked={strength === v} onChange={() => setStrength(v)} />
                  <span>{label}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>Do you want to write code?</legend>
            <div className="chips">
              {appetites.map(([v, label]) => (
                <label key={v}>
                  <input type="radio" name="code" checked={code === v} onChange={() => setCode(v)} />
                  <span>{label}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>
        <div className="picks" aria-live="polite">
          <p>Start by looking at</p>
          {picks.map((t) => (
            <Link key={t.id} to={`/tracks/${t.id}`}>
              <strong>{t.name}</strong>
              <span>{t.line}</span>
              <CodeLevel level={t.coding} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  useTitle('Tech careers for non-tech backgrounds')
  const sample = afterPaymentMessage(productById('masterclass'), 'Anjali')
  return (
    <>
      <section className="hero">
        <div className="wrap hero-in">
          <div className="hero-copy">
            <h1><span>Your degree wasn’t in tech.</span> <span>Your career can be.</span></h1>
            <p>
              Join a live 1-hour masterclass and see what seven tech jobs are really like. Then choose the one that suits you.
            </p>
            <Link to="/join" className="btn gold big">Join the masterclass for {inr(masterclass.price)}</Link>
            <p className="hero-when">{masterclass.dateLabel}, {masterclass.timeLabel}. {masterclass.venue}.</p>
          </div>
          <TrackWheel />
        </div>
      </section>

      <section className="hour">
        <div className="wrap">
          <h2>What happens in the hour</h2>
          <ol className="agenda">
            {agenda.map((a) => (
              <li key={a.title} style={{ '--m': a.minutes } as React.CSSProperties}>
                <b>{a.minutes} min</b>
                <h3>{a.title}</h3>
                <p>{a.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap block" id="tracks">
        <div className="head">
          <h2>Seven tracks, from no code to all code</h2>
          <p>Coding is what worries most people first, so we sorted by it.</p>
        </div>
        <ul className="index">
          {tracks.map((t) => (
            <li key={t.id}>
              <Link to={`/tracks/${t.id}`}>
                <strong>{t.name}</strong>
                <span>{t.line}</span>
                <CodeLevel level={t.coding} />
                <ChevronRight aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Finder />

      <section className="wrap block how" id="how">
        <div>
          <h2>From {inr(masterclass.price)} to your first batch</h2>
          <ol className="steps">
            <li>
              <h3>Pay {inr(masterclass.price)}</h3>
              <p>UPI, card or netbanking. It takes about a minute.</p>
            </li>
            <li>
              <h3>Join the WhatsApp channel</h3>
              <p>We message you the invite. Reminders and the class link are posted in the channel.</p>
            </li>
            <li>
              <h3>Attend the live hour</h3>
              <p>Ask questions, compare the tracks, and decide if one is for you.</p>
            </li>
            <li>
              <h3>Choose a batch</h3>
              <p>Pay the batch fee only if you want to continue. We add you to that batch’s group.</p>
            </li>
          </ol>
          <Link to="/batches" className="more">See upcoming batches</Link>
        </div>
        <div className="phone">
          <p>The message you get after paying</p>
          <WhatsAppBubble {...sample} />
        </div>
      </section>

      <section className="wrap block faq" id="faq">
        <div>
          <h2>Questions people ask first</h2>
          <p>Something else on your mind? <a href={chatLink()} target="_blank" rel="noreferrer">Ask us on WhatsApp</a>.</p>
        </div>
        <div>
          {faqs.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>{f.q}<Plus aria-hidden="true" /></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="close">
        <div className="wrap">
          <h2>Give it one hour before you give it six months.</h2>
          <Link to="/join" className="btn gold big">Join the masterclass for {inr(masterclass.price)}</Link>
          <p>{masterclass.dateLabel}, {masterclass.timeLabel}. {masterclass.venue}.</p>
        </div>
      </section>
    </>
  )
}
