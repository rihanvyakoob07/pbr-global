import { Link, useParams } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import { CodeLevel, useTitle } from '../components/bits'
import { batchForTrack } from '../data/batches'
import { masterclass } from '../data/site'
import { trackById, tracks } from '../data/tracks'
import { inr } from '../lib'
import NotFound from './NotFound'

export default function TrackPage() {
  const { id } = useParams()
  const t = trackById(id)
  useTitle(t?.name ?? 'Page not found')
  if (!t) return <NotFound />
  const b = batchForTrack(t.id)
  const others = tracks.filter((x) => x.id !== t.id)
  return (
    <>
      <section className="page-top">
        <div className="wrap">
          <Link to="/#tracks" className="back"><ChevronLeft aria-hidden="true" />All tracks</Link>
          <h1>{t.name}</h1>
          <p className="lead">{t.line}</p>
          <CodeLevel level={t.coding} />
        </div>
      </section>

      <div className="wrap block track">
        <div>
          <p className="intro">{t.about}</p>
          <h2>A good fit if</h2>
          <ul className="fits">{t.fits.map((f) => <li key={f}>{f}</li>)}</ul>
          <h2>What you learn, in order</h2>
          <ol className="steps">
            {t.stages.map((s) => (
              <li key={s.title}><h3>{s.title}</h3><p>{s.text}</p></li>
            ))}
          </ol>
          <h2>What you finish with</h2>
          <p>{t.project}</p>
          <h2>Tools you will use</h2>
          <p>{t.tools.join(', ')}</p>
          <h2>Entry-level roles to look for</h2>
          <p>{t.roles.join(', ')}</p>
        </div>
        <aside>
          <h2>Start with the masterclass</h2>
          <p>See if {t.name} suits you before paying for a batch.</p>
          <p className="price">{inr(masterclass.price)}</p>
          <Link to={`/join?interest=${t.id}`} className="btn red">Join the masterclass</Link>
          {b && (
            <div className="next">
              <h3>Next batch</h3>
              <p>Starts {b.starts}. {b.days}, {b.time}. {b.weeks} weeks, {inr(b.fee)}.</p>
              <Link to={`/join/${b.id}`} className="btn line">Enrol in this batch</Link>
              <small>Sample date and fee for v1.</small>
            </div>
          )}
        </aside>
      </div>

      <section className="wrap others">
        <h2>Compare with another track</h2>
        <div>{others.map((o) => <Link key={o.id} to={`/tracks/${o.id}`}>{o.name}</Link>)}</div>
      </section>
    </>
  )
}
