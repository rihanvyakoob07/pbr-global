import { describe, expect, it } from 'vitest'
import { normalisePhone, productById, suggestTracks, validateBuyer, type CodeAppetite, type Strength } from '.'
import { agenda } from '../data/site'
import { batches } from '../data/batches'
import { tracks } from '../data/tracks'

describe('phone', () => {
  it('accepts common Indian formats', () => {
    for (const p of ['9885397338', '+91 98853 97338', '098853-97338', '919885397338']) expect(normalisePhone(p)).toBe('9885397338')
  })
  it('rejects bad numbers', () => {
    for (const p of ['', '12345', '1234567890', '+1 415 555 0100']) expect(normalisePhone(p)).toBeNull()
  })
})

it('requires WhatsApp consent', () => {
  const ok = { name: 'Asha', phone: '9885397338', email: 'a@b.in', interest: '', optIn: true }
  expect(validateBuyer(ok)).toEqual({})
  expect(validateBuyer({ ...ok, optIn: false })).toHaveProperty('optIn')
})

it('always suggests two tracks inside the chosen coding range', () => {
  for (const s of ['words', 'numbers', 'people', 'puzzles', 'making'] as Strength[])
    for (const c of ['none', 'some', 'lots'] as CodeAppetite[]) {
      const r = suggestTracks(s, c)
      expect(r).toHaveLength(2)
      if (c === 'none') expect(r.every((t) => t.coding === 0)).toBe(true)
    }
})

it('keeps the dummy data consistent', () => {
  expect(agenda.reduce((n, a) => n + a.minutes, 0)).toBe(60)
  expect(tracks.map((t) => t.coding)).toEqual([...tracks.map((t) => t.coding)].sort())
  for (const b of batches) expect(tracks.some((t) => t.id === b.trackId)).toBe(true)
  expect(productById('nonsense').id).toBe('masterclass')
  expect(productById('ds-jan').price).toBe(29999)
})
