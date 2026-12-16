import type { EventItem } from './content'

export type Status = 'live' | 'upcoming' | 'ended'

const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

function istInstant(date: string, time = '00:00'): number {
  const [y, m, d] = date.split('-').map(Number)
  const [hh, mm] = time.split(':').map(Number)
  return Date.UTC(y, m - 1, d, hh, mm) - IST_OFFSET_MS
}

/**
 * Accepts an optional YYYY-MM-DD override (midday IST that day) so the page
 * can be previewed as of another date.
 */
export function resolveNow(override?: string | null): number {
  if (override && /^\d{4}-\d{2}-\d{2}$/.test(override)) {
    const t = istInstant(override, '12:00')
    if (!Number.isNaN(t)) return t
  }
  return Date.now()
}

export function eventStatus(e: EventItem, now: number): Status {
  if (now < istInstant(e.start, e.startTime)) return 'upcoming'
  if (now >= istInstant(e.end) + 24 * 60 * 60 * 1000) return 'ended'
  return 'live'
}

/** True once the whole IST day of `date` is over. */
export function dayHasPassed(date: string, now: number): boolean {
  return now >= istInstant(date) + 24 * 60 * 60 * 1000
}

export function formatLongDate(date: string): string {
  const [y, m, d] = date.split('-').map(Number)
  return `${d} ${MONTHS[m - 1]} ${y}`
}

export function formatShortDate(date: string): { day: number; month: string } {
  const [, m, d] = date.split('-').map(Number)
  return { day: d, month: MONTHS[m - 1].slice(0, 3) }
}
