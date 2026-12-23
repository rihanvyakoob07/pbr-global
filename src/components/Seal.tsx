/** Vector redraw of the PBR Global seal, traced by eye from the poster. Swap for the original artwork when supplied. */

export const Cap = ({ fill = 'var(--red)', line = '#fff' }: { fill?: string; line?: string }) => (
  <g>
    <path d="M-52 4v44L0 74l28-14V20L0 34z" fill={fill} />
    <path d="M0-62 86-20 0 24-86-20z" fill={fill} />
    <path d="M0-24 43-10V32" fill="none" stroke={line} strokeWidth="4" />
    <circle cy="-24" r="5.5" fill={line} />
    <path d="M37 30h12l5 38-11 10-11-10z" fill={fill} />
  </g>
)

export const Burst = ({ x, y, r = 13 }: { x: number; y: number; r?: number }) => {
  const pts = Array.from({ length: 16 }, (_, i) => {
    const a = (i * Math.PI) / 8
    const q = i % 2 ? r * 0.6 : r
    return `${(x + q * Math.sin(a)).toFixed(1)},${(y - q * Math.cos(a)).toFixed(1)}`
  })
  return <polygon points={pts.join(' ')} fill="var(--red)" />
}

/** compact drops the ring lettering, for small sizes where it cannot be read. */
export default function Seal({ size = 48, compact = false }: { size?: number; compact?: boolean }) {
  if (compact) {
    return (
      <svg width={size} height={size} viewBox="-110 -110 220 220" aria-hidden="true">
        <circle r="105" fill="#fff" stroke="var(--red)" strokeWidth="9" />
        <g transform="scale(.94) translate(0 -5)">
          <Cap />
        </g>
      </svg>
    )
  }
  return (
    <svg width={size} height={size} viewBox="-205 -205 410 410" role="img" aria-label="PBR Global seal">
      <defs>
        <path id="seal-top" d="M-138 0A138 138 0 0 1 138 0" />
        <path id="seal-bottom" d="M-168 0A168 168 0 0 0 168 0" />
      </defs>
      <circle r="200" fill="#fff" stroke="var(--red)" strokeWidth="7" />
      <circle r="125" fill="none" stroke="var(--red)" strokeWidth="7" />
      <text fill="var(--navy)" fontWeight="800" fontSize="45" letterSpacing="3" textAnchor="middle">
        <textPath href="#seal-top" startOffset="50%">PBR GLOBAL</textPath>
      </text>
      <text fill="var(--navy)" fontWeight="800" fontSize="20" letterSpacing=".6" textAnchor="middle">
        <textPath href="#seal-bottom" startOffset="50%">EMPOWERING MINDS FOR A GLOBAL FUTURE</textPath>
      </text>
      <Burst x={-162} y={-2} />
      <Burst x={162} y={-2} />
      <Cap />
    </svg>
  )
}
