/** SAMPLE data: every date, time, duration and fee below is a placeholder. */
export type Batch = {
  id: string
  trackId: string
  starts: string
  days: string
  time: string
  weeks: number
  fee: number
}

export const batches: Batch[] = [
  { id: 'dm-jan', trackId: 'digital-marketing', starts: '11 January', days: 'Mon to Fri', time: '7:00 to 8:30 PM', weeks: 10, fee: 14999 },
  { id: 'sm-jan', trackId: 'ai-scrum-master', starts: '16 January', days: 'Sat and Sun', time: '10:00 AM to 1:00 PM', weeks: 8, fee: 17999 },
  { id: 'ai-jan', trackId: 'ai-native', starts: '11 January', days: 'Mon to Fri', time: '8:00 to 9:30 PM', weeks: 10, fee: 19999 },
  { id: 'cs-jan', trackId: 'cyber-security', starts: '18 January', days: 'Mon to Fri', time: '7:00 to 8:30 PM', weeks: 16, fee: 24999 },
  { id: 'ds-jan', trackId: 'data-science', starts: '18 January', days: 'Mon to Fri', time: '8:00 to 9:30 PM', weeks: 20, fee: 29999 },
  { id: 'py-jan', trackId: 'python-full-stack', starts: '11 January', days: 'Mon to Fri', time: '6:30 to 8:00 PM', weeks: 20, fee: 27999 },
  { id: 'jv-jan', trackId: 'java-full-stack', starts: '18 January', days: 'Mon to Fri', time: '6:30 to 8:00 PM', weeks: 22, fee: 27999 },
]

export const batchById = (id?: string | null) => batches.find((b) => b.id === id)
export const batchForTrack = (trackId: string) => batches.find((b) => b.trackId === trackId)
