import { tracks, trackById, type Track } from '../data/tracks'
import { batchById } from '../data/batches'
import { masterclass } from '../data/site'

export const inr = (n: number) => '₹' + n.toLocaleString('en-IN')

/* ---------- Products ---------- */
export type Product = { id: string; kind: 'masterclass' | 'batch'; name: string; price: number; when: string }

export function productById(id?: string | null): Product {
  const b = batchById(id)
  if (b) {
    return {
      id: b.id,
      kind: 'batch',
      name: `${trackById(b.trackId)!.name} batch`,
      price: b.fee,
      when: `Starts ${b.starts}, ${b.days}, ${b.time}`,
    }
  }
  return {
    id: masterclass.id,
    kind: 'masterclass',
    name: masterclass.name,
    price: masterclass.price,
    when: `${masterclass.dateLabel}, ${masterclass.timeLabel}`,
  }
}

/* ---------- Form ---------- */
export type Buyer = { name: string; phone: string; email: string; interest: string; optIn: boolean }
export type BuyerErrors = Partial<Record<keyof Buyer, string>>

/** Returns a 10-digit Indian mobile number, or null. Accepts +91, 0 prefix, spaces and dashes. */
export function normalisePhone(raw: string): string | null {
  const d = raw.replace(/\D/g, '')
  const ten = d.length === 12 && d.startsWith('91') ? d.slice(2) : d.length === 11 && d.startsWith('0') ? d.slice(1) : d
  return /^[6-9]\d{9}$/.test(ten) ? ten : null
}

export function validateBuyer(b: Buyer): BuyerErrors {
  const e: BuyerErrors = {}
  if (b.name.trim().length < 2) e.name = 'Enter your full name.'
  if (!normalisePhone(b.phone)) e.phone = 'Enter a 10-digit Indian mobile number that has WhatsApp.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(b.email.trim())) e.email = 'Enter an email like name@example.com.'
  if (!b.optIn) e.optIn = 'We need this to send your class link on WhatsApp.'
  return e
}

/* ---------- Track finder ---------- */
export type Strength = 'words' | 'numbers' | 'people' | 'puzzles' | 'making'
export type CodeAppetite = 'none' | 'some' | 'lots'

const byStrength: Record<Strength, string[]> = {
  words: ['digital-marketing', 'ai-native', 'python-full-stack', 'ai-scrum-master'],
  numbers: ['data-science', 'digital-marketing', 'python-full-stack', 'ai-native'],
  people: ['ai-scrum-master', 'digital-marketing', 'ai-native', 'java-full-stack'],
  puzzles: ['cyber-security', 'data-science', 'java-full-stack', 'ai-scrum-master', 'digital-marketing'],
  making: ['ai-native', 'python-full-stack', 'java-full-stack', 'digital-marketing', 'ai-scrum-master'],
}
const range: Record<CodeAppetite, [number, number]> = { none: [0, 0], some: [1, 2], lots: [2, 3] }

/** Two tracks: those inside the coding range first, each group in order of fit with the strength. */
export function suggestTracks(strength: Strength, code: CodeAppetite): Track[] {
  const [lo, hi] = range[code]
  const order = byStrength[strength]
  const rank = (t: Track) => (order.includes(t.id) ? order.indexOf(t.id) : 99)
  const inRange = (t: Track) => t.coding >= lo && t.coding <= hi
  return [...tracks].filter(inRange).sort((a, b) => rank(a) - rank(b)).slice(0, 2)
}

/* ---------- Session storage that never throws ---------- */
export const store = {
  get<T>(key: string): T | null {
    try {
      return JSON.parse(sessionStorage.getItem('pbr:' + key) || 'null')
    } catch {
      return null
    }
  },
  set(key: string, value: unknown) {
    try {
      sessionStorage.setItem('pbr:' + key, JSON.stringify(value))
    } catch {
      /* private mode: the page still works, it just forgets */
    }
  },
}
