const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000
const DAY_MS = 24 * 60 * 60 * 1000

/** Instant of a wall-clock time in IST. */
export function ist(date: string, time = '00:00'): number {
  const [y, m, d] = date.split('-').map(Number)
  const [hh, mm] = time.split(':').map(Number)
  return Date.UTC(y, m - 1, d, hh, mm) - IST_OFFSET_MS
}

/** First instant after the IST day `date` is over. */
export function endOfDay(date: string): number {
  return ist(date) + DAY_MS
}

/**
 * Accepts an optional YYYY-MM-DD or YYYY-MM-DDTHH:MM override in IST so the
 * page can be previewed as of another date. A bare date means midday.
 */
export function resolveNow(override?: string | null): number {
  const m = override?.match(/^(\d{4}-\d{2}-\d{2})(?:T(\d{2}:\d{2}))?$/)
  if (m) {
    const t = ist(m[1], m[2] ?? '12:00')
    if (!Number.isNaN(t)) return t
  }
  return Date.now()
}

export const PAGE_URL = 'https://bgmi-uc-up-event.apps.grok.bot/'
export const MISSIONS_URL = 'https://www.swag.gg/missions/samays-crazzzy-missions-10-dec-2026-10-jan-2027'
export const UC_URL = 'https://www.swag.gg/gift-cards/bgmi'
export const GOLD_SPIN_URL = 'https://www.swag.gg/news-and-events/bgmi-cryoveil-witch-gold-spin-december-2026'
export const NEWS_URL = 'https://www.swag.gg/news-and-events'

export const UC_UP_START = ist('2026-12-25', '05:30')
export const UC_UP_END = endOfDay('2027-01-11')
/** Samay's Crazzzy Missions runs until 10 January 2027. */
export const MISSIONS_END = endOfDay('2027-01-10')

export type Status = 'upcoming' | 'live' | 'ended'

export function ucUpStatus(now: number): Status {
  if (now < UC_UP_START) return 'upcoming'
  if (now < UC_UP_END) return 'live'
  return 'ended'
}

export type SpendEvent = {
  name: string
  end: string
  endLabel: string
  body: string
  link?: { label: string; href: string }
}

export const spendEvents: SpendEvent[] = [
  {
    name: 'Cryoveil Witch Gold Spin',
    end: '2027-01-26',
    endLabel: 'Until 26 January 2027',
    body: 'An ice sorceress Ultimate Set with an upgradable Groza skin.',
    link: { label: 'Read the guide', href: GOLD_SPIN_URL },
  },
  {
    name: 'Samay Raina Spin',
    end: '2027-01-18',
    endLabel: 'Until 18 January 2027',
    body: 'Samay Crazzy Set, Crazzy Cover, Special Voice, Party Popper Backpack, Crazzy Parachute and Party Popper DP-28.',
    link: { label: "Win UC in Samay's Crazzzy Missions", href: MISSIONS_URL },
  },
  {
    name: 'Miravix X-Suit',
    end: '2027-02-28',
    endLabel: 'Until 28 February 2027',
    body: 'A fox-inspired X-Suit with three upgradable forms and an upgradable M249.',
  },
  {
    name: 'Buddy Spin',
    end: '2027-01-31',
    endLabel: 'Until 31 January 2027',
    body: 'Win companions and their special outfits.',
  },
  {
    name: 'Royale Pass A22',
    end: '2027-01-21',
    endLabel: 'Until 21 January 2027',
    body: "BGMI's season pass. The key reward is the Opulent Valkyrie Set.",
  },
  {
    name: 'Godzilla Spin and Prize Path',
    end: '2027-01-15',
    endLabel: 'Until 15 January 2027',
    body: 'The Burning Godzilla Urban Set, an upgradable Burning Godzilla Groza and a King Ghidorah Buddy.',
  },
  {
    name: 'Bentley Speed Drift',
    end: '2027-01-13',
    endLabel: 'Until 13 January 2027',
    body: 'Bentayga Azure, Continental GTC Mulliner and Flying Spur Mulliner skins in several finishes.',
  },
  {
    name: 'Greatwolf Fenrir Gold Spin',
    end: '2026-12-31',
    endLabel: 'Until 31 December 2026',
    body: 'Ends during UC UP. A wolf warrior set with an upgradable S12K.',
  },
]

/** Prices on Swag as of 22 December 2026. */
export const ucPacks = [
  { uc: 12, bonus: 1, price: 15 },
  { uc: 24, bonus: 2, price: 30 },
  { uc: 60, bonus: 6, price: 75 },
  { uc: 300, bonus: 60, price: 380 },
  { uc: 600, bonus: 120, price: 750 },
  { uc: 1500, bonus: 450, price: 1900 },
  { uc: 3000, bonus: 1050, price: 3800 },
  { uc: 6000, bonus: 2400, price: 7500 },
  { uc: 13040, bonus: 5140, price: 16300 },
]

export function pricePerUc(p: { uc: number; bonus: number; price: number }): number {
  return p.price / (p.uc + p.bonus)
}

export function bestValuePack() {
  return ucPacks.reduce((best, p) => (pricePerUc(p) < pricePerUc(best) ? p : best))
}

/** Text that depends on the UC UP status. Shared by the page and its schema. */
export function copyFor(status: Status) {
  return {
    introFirst:
      status === 'ended'
        ? 'The last UC UP ran from 25 December 2026 to 11 January 2027.'
        : status === 'live'
          ? 'The BGMI UC UP is live from 25 December 2026, 5:30 AM IST, until 11 January 2027.'
          : 'The next BGMI UC UP starts on 25 December 2026 at 5:30 AM IST and runs until 11 January 2027.',
    liveNowAnswer:
      status === 'ended'
        ? 'No. The last UC UP ran from 25 December 2026 to 11 January 2027.'
        : status === 'live'
          ? 'Yes. This UC UP runs until 11 January 2027.'
          : 'The current UC UP is live until 24 December 2026. The next one starts on 25 December.',
  }
}

export function faqsFor(status: Status) {
  const c = copyFor(status)
  return [
    { q: 'When is the next UC UP event in BGMI?', a: 'From 25 December 2026, 5:30 AM IST, to 11 January 2027.' },
    { q: 'Is UC UP live right now?', a: c.liveNowAnswer },
    { q: 'What is UC UP in BGMI?', a: 'A limited-time promotion where players get bonus UC in the game when they top up.' },
    { q: 'How much bonus UC will I get?', a: 'The tiers for this UC UP are not public yet. Check the UC UP event in BGMI once it starts.' },
    { q: 'How do I claim UC UP rewards?', a: 'Guides describe topping up during the event, then claiming the bonus on the UC UP event page in BGMI.' },
    { q: 'UC UP event kab aayega?', a: 'Agla UC UP 25 December 2026 ko subah 5:30 baje shuru hoga aur 11 January 2027 tak chalega.' },
    { q: 'Where can I buy BGMI UC?', a: 'On Swag, an official BGMI UC partner. Enter your BGMI User ID, pick a pack and pay.' },
  ]
}
