import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useTitle } from '../components/bits'
import { batches } from '../data/batches'
import { masterclass } from '../data/site'
import { trackById } from '../data/tracks'
import { inr } from '../lib'

export default function Batches() {
  useTitle('Upcoming batches')
  const [when, setWhen] = useState<'all' | 'week' | 'weekend'>('all')
  const isWeekend = (d: string) => d.startsWith('Sat')
  const list = batches.filter((b) => when === 'all' || isWeekend(b.days) === (when === 'weekend'))
  return (
    <>
      <section className="page-top">
        <div className="wrap">
          <h1>Upcoming batches</h1>
          <p className="lead">
            Already know your track? Enrol here. Still deciding? <Link to="/join">Join the {inr(masterclass.price)} masterclass</Link> first.
          </p>
        </div>
      </section>
      <section className="wrap block">
        <fieldset className="filter">
          <legend className="sr">Show batches</legend>
          <div className="chips">
            {([['all', 'All batches'], ['week', 'Weekday evenings'], ['weekend', 'Weekends']] as const).map(([v, l]) => (
              <label key={v}>
                <input type="radio" name="when" checked={when === v} onChange={() => setWhen(v)} />
                <span>{l}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <ul className="batches">
          {list.map((b) => {
            const name = trackById(b.trackId)!.name
            return (
              <li key={b.id}>
                <div><h2><Link to={`/tracks/${b.trackId}`}>{name}</Link></h2><p>{b.weeks} weeks, live online</p></div>
                <div><strong>{b.starts}</strong><p>{b.days}, {b.time}</p></div>
                <strong className="fee">{inr(b.fee)}</strong>
                <Link to={`/join/${b.id}`} className="btn line" aria-label={`Enrol in ${name}`}>Enrol</Link>
              </li>
            )
          })}
        </ul>
        <p className="note">Dates, times and fees are sample data for v1.</p>
      </section>
    </>
  )
}
