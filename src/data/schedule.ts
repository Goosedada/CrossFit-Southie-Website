// Regular weekly class schedule, copied from the Zen Planner calendar (a normal week, no holidays).
// Update here when class times change. Zen Planner stays the place to book.

export type ClassType = 'crossfit' | 'hiit' | 'ssc' | 'hyrox' | 'hybrid' | 'fundamentals'

export const CLASS_TYPES: Record<ClassType, { label: string; short: string; color: string; to: string }> = {
  crossfit: { label: 'CrossFit', short: 'CrossFit', color: '#2f5d8a', to: '/programs/crossfit/' },
  hiit: { label: 'STRIVE HIIT', short: 'HIIT', color: '#c2410c', to: '/programs/strive/hiit/' },
  ssc: { label: 'STRIVE Strength & Conditioning', short: 'Strength & Cond.', color: '#9a3412', to: '/programs/strive/ssc/' },
  hyrox: { label: 'STRIVE HYROX', short: 'HYROX', color: '#b45309', to: '/programs/strive/hyrox/' },
  hybrid: { label: 'STRIVE HYBRID', short: 'Hybrid', color: '#a16207', to: '/programs/strive/' },
  fundamentals: { label: 'CrossFit Fundamentals', short: 'Fundamentals', color: '#15803d', to: '/programs/fundamentals/' },
}

export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] as const

const cf = (times: string[]) => times.map((time) => ({ time, type: 'crossfit' as ClassType }))
const weekdayCF = cf(['5:00 AM', '6:00 AM', '7:00 AM', '8:00 AM', '11:00 AM', '4:00 PM', '5:00 PM', '6:00 PM', '7:00 PM'])

export const WEEK: Record<(typeof DAYS)[number], { time: string; type: ClassType }[]> = {
  Monday: [...weekdayCF, { time: '6:00 AM', type: 'ssc' }, { time: '6:00 PM', type: 'hybrid' }, { time: '7:00 PM', type: 'fundamentals' }],
  Tuesday: [...weekdayCF, { time: '6:00 AM', type: 'hiit' }, { time: '6:00 PM', type: 'hyrox' }],
  Wednesday: [...weekdayCF, { time: '6:00 AM', type: 'ssc' }, { time: '6:00 PM', type: 'hyrox' }],
  Thursday: [...weekdayCF, { time: '6:00 AM', type: 'hyrox' }, { time: '6:00 PM', type: 'hyrox' }, { time: '7:00 PM', type: 'fundamentals' }],
  Friday: [...cf(['5:00 AM', '6:00 AM', '7:00 AM', '8:00 AM', '9:30 AM', '11:00 AM', '4:00 PM', '5:00 PM', '6:00 PM']), { time: '6:00 AM', type: 'ssc' }],
  Saturday: cf(['7:00 AM', '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM']),
  Sunday: [...cf(['9:00 AM', '10:00 AM']), { time: '11:00 AM', type: 'hiit' }],
}

// Minutes after midnight, for sorting "5:00 AM" style times
export const toMinutes = (t: string) => {
  const [, h, m, ap] = t.match(/(\d+):(\d+) (AM|PM)/)!
  return ((Number(h) % 12) + (ap === 'PM' ? 12 : 0)) * 60 + Number(m)
}

export const ALL_TIMES = [...new Set(Object.values(WEEK).flat().map((c) => c.time))].sort((a, b) => toMinutes(a) - toMinutes(b))

export const shortTime = (t: string) => t.replace(':00', '').replace(' AM', 'am').replace(' PM', 'pm')
