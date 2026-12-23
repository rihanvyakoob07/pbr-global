import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { codingLabel, tracks } from '../data/tracks'
import { Burst, Cap } from './Seal'

const N = tracks.length
const STEP = 360 / N
const polar = (r: number, deg: number) => {
  const a = (deg * Math.PI) / 180
  return `${(r * Math.sin(a)).toFixed(2)} ${(-r * Math.cos(a)).toFixed(2)}`
}
const h = STEP / 2
const SECTOR = `M${polar(384, -h)}A384 384 0 0 1 ${polar(384, h)}L${polar(262, h)}A262 262 0 0 0 ${polar(262, -h)}Z`

/** The logo's seal, enlarged into a dial. The chosen track turns to the top. */
export default function TrackWheel() {
  // turn counts steps without wrapping, so the ring always takes the short way round
  const [turn, setTurn] = useState(2)
  const active = ((turn % N) + N) % N
  const t = tracks[active]
  const goTo = (i: number) => {
    let d = (i - active + N) % N
    if (d > N / 2) d -= N
    setTurn(turn + d)
  }

  return (
    <div className="wheel" role="group" aria-label="Explore the seven tracks">
      <svg viewBox="-400 -400 800 800" className="wheel-ring">
        <defs>
          <path id="wheel-arc" d={`M${polar(312, -h)}A312 312 0 0 1 ${polar(312, h)}`} />
        </defs>
        <circle r="398" fill="#fff" />
        <g className="wheel-turn" style={{ transform: `rotate(${-turn * STEP}deg)` }}>
          {tracks.map((tr, i) => (
            <g key={tr.id} transform={`rotate(${i * STEP})`} className={i === active ? 'seg on' : 'seg'} onClick={() => goTo(i)}>
              <path d={SECTOR} />
              <text textAnchor="middle">
                <textPath href="#wheel-arc" startOffset="50%">{tr.name}</textPath>
              </text>
            </g>
          ))}
          {tracks.map((tr, i) => (
            <g key={tr.id} transform={`rotate(${(i + 0.5) * STEP})`}>
              <Burst x={0} y={-323} r={11} />
            </g>
          ))}
        </g>
        <circle r="388" className="line" />
        <circle r="256" className="line" />
      </svg>
      <div className="wheel-core">
        <svg viewBox="-90 -66 180 146" className="wheel-cap" aria-hidden="true">
          <Cap />
        </svg>
        <div aria-live="polite">
          <h2>{t.name}</h2>
          <p>{t.line}</p>
          <p className="wheel-code">{codingLabel[t.coding]}</p>
        </div>
        <div className="wheel-nav">
          <button type="button" onClick={() => setTurn(turn - 1)} aria-label="Previous track">
            <ChevronLeft />
          </button>
          <Link to={`/tracks/${t.id}`}>See this track</Link>
          <button type="button" onClick={() => setTurn(turn + 1)} aria-label="Next track">
            <ChevronRight />
          </button>
        </div>
      </div>
    </div>
  )
}
