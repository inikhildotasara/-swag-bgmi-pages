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

export const CANONICAL_URL = 'https://www.swag.gg/news-and-events/bgmi-uc-up-event'
export const MISSIONS_URL = 'https://www.swag.gg/missions/samays-crazzzy-missions-10-dec-2026-10-jan-2027'
export const UC_URL = 'https://www.swag.gg/gift-cards/bgmi'
export const GOLD_SPIN_URL = 'https://www.swag.gg/news-and-events/bgmi-cryoveil-witch-gold-spin-december-2026'
export const NEWS_URL = 'https://www.swag.gg/news-and-events'

export const UC_UP_START = ist('2026-12-25', '05:30')
export const UC_UP_COUNTDOWN_END = ist('2027-01-11', '23:59')
export const UC_UP_END = endOfDay('2027-01-11')
/** The current UC UP runs until 24 December 2026. */
export const CURRENT_UC_UP_END = endOfDay('2026-12-24')
/** Win UC free panel hides from 11 January 2027. */
export const MISSIONS_END = ist('2027-01-11')

export type Status = 'upcoming' | 'live' | 'ended'

export function ucUpStatus(now: number): Status {
  if (now < UC_UP_START) return 'upcoming'
  if (now < UC_UP_END) return 'live'
  return 'ended'
}

export function hasEnded(date: string, now: number): boolean {
  return now >= endOfDay(date)
}

/** Live items first, ended items last, each group keeping its order. */
export function endedLast<T extends { end: string }>(items: T[], now: number): (T & { ended: boolean })[] {
  const tagged = items.map(i => ({ ...i, ended: hasEnded(i.end, now) }))
  return [...tagged.filter(i => !i.ended), ...tagged.filter(i => i.ended)]
}

export type Deadline = { end: string; dateLabel: string; title: string; line: string }

export const deadlines: Deadline[] = [
  { end: '2026-12-31', dateLabel: '31 December 2026', title: 'Greatwolf Fenrir Gold Spin ends', line: 'The first Ultimate Set of 4.7, with an upgradable S12K.' },
  { end: '2027-01-12', dateLabel: '12 January 2027', title: 'IVE Lucky Spin ends', line: 'The IVE collaboration spin.' },
  { end: '2027-01-13', dateLabel: '13 January 2027', title: 'Bentley Speed Drift ends', line: 'Bentley Bentayga, Continental GTC and Flying Spur skins.' },
  { end: '2027-01-15', dateLabel: '15 January 2027', title: 'Godzilla Spin and Prize Path end', line: 'Burning Godzilla items and the King Ghidorah Buddy.' },
  { end: '2027-01-18', dateLabel: '18 January 2027', title: 'Samay Raina Spin ends', line: 'The Samay Crazzy Set and Party Popper DP-28.' },
  { end: '2027-01-21', dateLabel: '21 January 2027', title: 'Royale Pass A22 ends', line: 'The season pass, led by the Opulent Valkyrie Set.' },
  { end: '2027-01-26', dateLabel: '26 January 2027', title: 'Cryoveil Witch Gold Spin ends', line: 'The second Ultimate Set of 4.7, with an upgradable Groza.' },
  { end: '2027-01-31', dateLabel: '31 January 2027', title: 'Buddy Spin ends', line: 'Companions and their outfits.' },
  { end: '2027-02-28', dateLabel: '28 February 2027', title: 'Miravix X-Suit ends', line: 'The fox-inspired X-Suit.' },
]

export function duringUcUp(date: string): boolean {
  return date >= '2026-12-25' && date <= '2027-01-11'
}

export type Drop = {
  name: string
  end: string
  endLabel: string
  line: string
  items?: string[]
  link?: { label: string; href: string }
}

export const bigDrops: Drop[] = [
  {
    name: 'Cryoveil Witch Gold Spin',
    end: '2027-01-26',
    endLabel: 'Until 26 January 2027',
    line: 'An ice sorceress Ultimate Set and the second gilt set of the 4.7 season.',
    items: ['Cryoveil Witch Set', 'Cryoveil Witch Cover', 'Cryoveil Witch - Groza (Lv. 1)', 'Rimeflow Squid Glider', 'Cryoveil Witch Backpack', 'Cryoveil Witch Grenade', 'Cryoveil Witch Molotov Cocktail'],
    link: { label: 'Read the full guide', href: GOLD_SPIN_URL },
  },
  {
    name: 'Greatwolf Fenrir Gold Spin',
    end: '2026-12-31',
    endLabel: 'Ends 31 December 2026',
    line: 'The first Ultimate Set of 4.7, with a dual wolf glider and an advanced upgradable S12K. It ends during UC UP.',
    items: ['Greatwolf Fenrir Set', 'Greatwolf Fenrir - S12K (Lv. 1)', 'Sunmoon Twilight Glider', 'Greatwolf Fenrir Backpack', 'Greatwolf Fenrir Grenade', 'Greatwolf Fenrir Molotov Cocktail'],
  },
  {
    name: 'Miravix X-Suit',
    end: '2027-02-28',
    endLabel: 'Until 28 February 2027',
    line: 'A fox-inspired X-Suit with three upgradable forms, Cascade, Aether and Prism, and a matching upgradable M249.',
    items: ['Aether Miravix X-Suit (7-Star)', 'Cascade Miravix X-Suit (7-Star)', 'Prism Miravix X-Suit (7-Star)', 'Miravix Backpack', 'Miravix Helmet', 'Miravix Molotov Cocktail', 'Miravix Grenade', 'Miravix - M249 (Lv. 7)'],
  },
  {
    name: 'Samay Raina Spin',
    end: '2027-01-18',
    endLabel: 'Until 18 January 2027',
    line: 'The spin from the Samay Raina collab in BGMI.',
    items: ['Samay Crazzy Set', 'Crazzy Cover', 'Samay Raina Special Voice', 'Party Popper Backpack', 'Crazzy Parachute', 'Party Popper DP-28', 'Festive Noble Set', 'Celebration Maverick Set'],
    link: { label: "Win UC in Samay's Crazzzy Missions", href: MISSIONS_URL },
  },
]

export const smallDrops: Drop[] = [
  {
    name: 'Godzilla Spin and Prize Path',
    end: '2027-01-15',
    endLabel: 'Until 15 January 2027',
    line: 'Burning Godzilla Urban Set, Burning Godzilla - Groza (Lv. 1), King Ghidorah Buddy, Godzilla King of the Monsters UAZ and more.',
  },
  {
    name: 'Bentley Speed Drift',
    end: '2027-01-13',
    endLabel: 'Until 13 January 2027',
    line: 'Twelve Bentley skins across the Bentayga Azure, Continental GTC Mulliner and Flying Spur Mulliner, in finishes such as Galaxy Glitter, Holocrystal and Kingfisher.',
  },
  {
    name: 'Royale Pass A22',
    end: '2027-01-21',
    endLabel: 'Until 21 January 2027',
    line: "BGMI's season pass. Its key reward is the Opulent Valkyrie Set (Lv. 1).",
  },
]

export const ucPacks = [
  { name: '12 UC + 1 bonus UC', price: '₹15', perUc: '₹1.15' },
  { name: '24 UC + 2 bonus UC', price: '₹30', perUc: '₹1.15' },
  { name: '60 UC + 6 bonus UC', price: '₹75', perUc: '₹1.14' },
  { name: '300 UC + 60 bonus UC', price: '₹380', perUc: '₹1.06' },
  { name: '600 UC + 120 bonus UC', price: '₹750', perUc: '₹1.04' },
  { name: '1,500 UC + 450 bonus UC', price: '₹1,900', perUc: '₹0.97' },
  { name: '3,000 UC + 1,050 bonus UC', price: '₹3,800', perUc: '₹0.94' },
  { name: '6,000 UC + 2,400 bonus UC', price: '₹7,500', perUc: '₹0.89', best: true },
  { name: '13,040 UC + 5,140 bonus UC', price: '₹16,300', perUc: '₹0.90' },
]

const INTRO_REST = 'While it is live, BGMI gives you bonus UC on top of what you buy. It lands in the busiest stretch of the 4.7 season: two Ultimate Sets, the Samay Raina collab, an X-Suit and four other spins are all live. One of them ends during UC UP, and four more end within a week after it. Here is how UC UP works, which deadlines to watch and how to plan your UC.'

export function introFor(status: Status): string {
  const first =
    status === 'live'
      ? 'BGMI UC UP is live now, from 25 December 2026 to 11 January 2027.'
      : status === 'ended'
        ? 'The last BGMI UC UP ran from 25 December 2026 to 11 January 2027.'
        : 'The next BGMI UC UP starts on 25 December 2026 at 5:30 AM IST and runs for 18 days, until 11 January 2027.'
  return `${first} ${INTRO_REST}`
}

/** FAQ text shared by the page and its schema. */
export function faqsFor(status: Status) {
  const liveNow =
    status === 'live'
      ? 'Yes. BGMI UC UP is live now, from 25 December 2026 to 11 January 2027.'
      : status === 'ended'
        ? 'No. The last BGMI UC UP ran from 25 December 2026 to 11 January 2027.'
        : 'The current UC UP runs until 24 December 2026. The next one starts on 25 December.'
  return [
    { q: 'When is the next UC UP event in BGMI?', a: 'From 25 December 2026, 5:30 AM IST, to 11 January 2027.' },
    { q: 'How long does UC UP last?', a: '18 days, from 25 December 2026 to 11 January 2027.' },
    { q: 'Is UC UP live right now?', a: liveNow },
    { q: 'What is UC UP in BGMI?', a: 'A limited-time promotion where players get bonus UC in the game when they top up.' },
    { q: 'Is UC UP free?', a: 'No. The bonus UC comes on top of UC you buy during the event. Swag Missions is a free way to win UC.' },
    { q: 'How much bonus UC will I get?', a: 'BGMI shows the bonus levels on the UC UP event page when it starts on 25 December.' },
    { q: 'Which spins end during UC UP?', a: 'The Greatwolf Fenrir Gold Spin ends on 31 December 2026, during UC UP. IVE, Bentley, Godzilla and Samay Raina end between 12 and 18 January 2027.' },
    { q: 'UC UP event kab aayega?', a: 'Agla UC UP 25 December 2026 ko subah 5:30 baje shuru hoga aur 11 January 2027 tak chalega.' },
    { q: 'Where can I buy BGMI UC?', a: 'On Swag, an official BGMI UC partner. Enter your BGMI User ID, pick a pack and pay.' },
  ]
}
