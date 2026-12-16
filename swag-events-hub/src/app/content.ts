export type ItemType = 'News' | 'Event'

export type Banner = {
  wide: string
  mobile?: string
  alt: string
  width: number
  height: number
}

export type Link = { label: string; href: string }

export type NewsItem = {
  id: string
  type: 'News'
  game: string
  date: string
  title: string
  body: string
  link?: Link
  source: string
}

export type EventItem = {
  id: string
  type: 'Event'
  game: string
  /** YYYY-MM-DD, IST. Starts at 00:00 IST unless startTime is set. */
  start: string
  startTime?: string
  /** YYYY-MM-DD, IST. Runs to the end of this day. */
  end: string
  dateLabel: string
  title: string
  body: string
  lookFor?: string[]
  cta?: Link
  link?: Link
  banner?: Banner
}

export type DateToKnow = {
  date: string
  game: string
  type: ItemType
  label: string
  targetId: string
}

export const SITE_URL = 'https://bgmi-events.apps.grok.bot'

/** Known games in display order. Games found in content but missing here are appended. */
export const GAME_ORDER = ['BGMI', 'BGMI Air', 'VALORANT', 'League of Legends', 'Real Cricket']

export const lead: EventItem = {
  id: 'cryoveil-witch-gold-spin',
  type: 'Event',
  game: 'BGMI',
  start: '2026-12-18',
  startTime: '05:30',
  end: '2027-01-26',
  dateLabel: '18 December 2026 to 26 January 2027',
  title: 'Cryoveil Witch Gold Spin',
  body: 'An ice sorceress with a crown of crystals, a giant ice squid glider and an upgradable Groza skin. See every item, how the spin works and how to plan your UC.',
  cta: { label: 'Read the full guide', href: 'https://bgmi-gold-spin-cryoveil.apps.grok.bot/' },
  banner: {
    wide: '/cryoveil-witch-wide.png',
    mobile: '/cryoveil-witch-square.png',
    alt: 'Cryoveil Witch Ultimate Set banner for BGMI: an ice sorceress with silver-blue hair and a crystal crown, with the text "Unleash the frost with the Cryoveil Witch Ultimate Set"',
    width: 1200,
    height: 251,
  },
}

export const news: NewsItem[] = [
  {
    id: 'bgmi-air-launch',
    type: 'News',
    game: 'BGMI Air',
    date: '2026-12-10',
    title: 'BGMI Air is out now',
    body: 'The lighter version of BGMI has launched on Android and iPhone. The first download is about 1 GB, roughly 65% smaller than BGMI, and it needs at least 1.5 GB of RAM. Your existing BGMI account works with it.',
    link: { label: 'See BGMI Air on Swag', href: 'https://www.swag.gg/bgmi-air' },
    source: 'https://www.battlegroundsmobileindia.com/en/news/11490',
  },
  {
    id: 'lol-ranked-season-end',
    type: 'News',
    game: 'League of Legends',
    date: '2026-12-08',
    title: 'Ranked season ends on 6 January',
    body: 'Patch 26.24 confirms that Ranked Season 3 of 2026 ends on 6 January 2027 at 11:59 PM, local server time. Ranked queues then close until the next season begins, so finish your climb before that.',
    source: 'https://www.leagueoflegends.com/en-us/news/game-updates/league-of-legends-patch-26-24-notes/',
  },
  {
    id: 'valorant-patch-13-11',
    type: 'News',
    game: 'VALORANT',
    date: '2026-12-01',
    title: 'A new security rule for Ascendant and above',
    body: 'From 11 December, PC players on Windows 10 ranked Ascendant or higher must turn on TPM and Secure Boot to play. Patch 13.11 also makes the Warden stronger, with a faster fire rate and better wall penetration.',
    source: 'https://playvalorant.com/en-us/news/game-updates/valorant-patch-notes-13-11/',
  },
  {
    id: 'real-cricket-5-5',
    type: 'News',
    game: 'Real Cricket',
    date: '2026-11-27',
    title: 'Version 5.5 brings a new multiplayer season',
    body: 'The update starts Multiplayer Season 10, refreshes the squads in the Aussie 20-20 tournament and fixes stability issues.',
    source: 'https://play.google.com/store/apps/details?id=com.nautilus.realcricket',
  },
]

/** Order matters: within the live section, the first four shown get large cards. */
export const events: EventItem[] = [
  {
    id: 'samay-raina',
    type: 'Event',
    game: 'BGMI',
    start: '2026-12-09',
    end: '2027-01-18',
    dateLabel: '9 December 2026 to 18 January 2027',
    title: 'Samay Raina in BGMI',
    body: 'Samay Raina follows CarryMinati and Techno Gamerz into BGMI. Find him as a bus conductor with his own comedy-themed bus, complete his missions in order and collect tokens.',
    lookFor: ['Crazzy Set', 'Special voice pack', 'Banana Man', 'DP-28 skin'],
  },
  {
    id: 'samays-crazzzy-missions',
    type: 'Event',
    game: 'BGMI',
    start: '2026-12-10',
    end: '2027-01-10',
    dateLabel: '10 December 2026 to 10 January 2027',
    title: "Samay's Crazzzy Missions on Swag",
    body: 'Link your BGMI ID, complete missions to earn tickets, and use them to enter draws for BGMI UC. BGMI Air counts too.',
    cta: { label: 'Join for free', href: 'https://www.swag.gg/missions/samays-crazzzy-missions-10-dec-2026-10-jan-2027' },
  },
  {
    id: 'godzilla',
    type: 'Event',
    game: 'BGMI',
    start: '2026-11-23',
    end: '2027-01-15',
    dateLabel: '23 November 2026 to 15 January 2027',
    title: 'Godzilla returns',
    body: 'Godzilla is back with a Prize Path, where you complete missions to unlock items, plus a Lucky Spin. The collection includes the Burning Godzilla Urban Set, an upgradable Groza skin, a King Ghidorah Buddy and a Godzilla UAZ.',
  },
  {
    id: 'greatwolf-fenrir',
    type: 'Event',
    game: 'BGMI',
    start: '2026-11-25',
    end: '2026-12-31',
    dateLabel: '25 November to 31 December 2026',
    title: 'Greatwolf Fenrir Gold Spin',
    body: 'The first Ultimate Set of the 4.7 season. It brings the first advanced upgradable S12K skin, plus the two-wolf Sunmoon Twilight Glider.',
  },
  {
    id: 'miravix',
    type: 'Event',
    game: 'BGMI',
    start: '2026-12-01',
    end: '2027-02-28',
    dateLabel: '1 December 2026 to 28 February 2027',
    title: 'Miravix X-Suit',
    body: 'A fox-inspired X-Suit with three upgradable forms: Cascade, Aether and Prism. A matching upgradable M249 skin comes with it.',
  },
  {
    id: 'bentley',
    type: 'Event',
    game: 'BGMI',
    start: '2026-11-21',
    end: '2027-01-13',
    dateLabel: '21 November 2026 to 13 January 2027',
    title: 'Bentley Speed Drift',
    body: 'Three Bentley models in several finishes: the Bentayga Azure, Continental GTC Mulliner and Flying Spur Mulliner.',
  },
  {
    id: 'arctic-chronicles',
    type: 'Event',
    game: 'BGMI',
    start: '2026-11-18',
    end: '2027-01-18',
    dateLabel: '18 November 2026 to 18 January 2027',
    title: 'Arctic Chronicles',
    body: 'A Nordic winter mode on Erangel, Livik and Vikendi, inspired by the giant serpent Jormungandr. Blow a horn to raise a sunken tower, take on the Ancient Beast and ride the Aurora Pegasus. If you are eliminated, you can earn a way back through the Aurora Realm.',
  },
  {
    id: 'erangel-subzero',
    type: 'Event',
    game: 'BGMI',
    start: '2026-12-03',
    end: '2027-01-18',
    dateLabel: '3 December 2026 to 18 January 2027',
    title: 'Erangel Subzero',
    body: 'Erangel has frozen over in Ranked matches. Stalber is frozen solid, Shelter is now a crash site with rare supplies, and part of the Sosnovka bridge has collapsed. Look out for the Snowboard, Snowbike and Thermal Protection Suit.',
  },
  {
    id: 'snow-festival',
    type: 'Event',
    game: 'BGMI',
    start: '2026-12-17',
    end: '2026-12-26',
    dateLabel: '17 to 26 December 2026',
    title: 'Snow Festival',
    body: 'A festival playground with snow pile check-ins, carousel rides, ice fishing and slides.',
  },
  {
    id: 'team-popularity-battle',
    type: 'Event',
    game: 'BGMI',
    start: '2026-12-19',
    end: '2027-01-04',
    dateLabel: '19 December 2026 to 4 January 2027',
    title: 'Team Popularity Battle',
    body: "The team round of BGMI's Popularity Battle Annual Gala.",
  },
  {
    id: 'new-year-countdown',
    type: 'Event',
    game: 'BGMI',
    start: '2026-12-31',
    end: '2026-12-31',
    dateLabel: '31 December 2026',
    title: 'New Year countdown',
    body: 'A giant countdown appears in the sky at 8 PM IST, with fireworks at midnight. On Erangel, the Music Fountain lifts you up to watch.',
  },
  {
    id: 'kiaraa-showdown',
    type: 'Event',
    game: 'BGMI',
    start: '2026-10-08',
    end: '2026-11-17',
    dateLabel: '8 October to 17 November 2026',
    title: 'Kiaraa Showdown',
    body: "Swag's own challenge for BGMI players. More than 4.8 lakh players dealt damage to Kiaraa, kept up their login days and survived longer to unlock cashback chests.",
    link: { label: 'See the event page', href: 'https://www.swag.gg/missions/kiaraa-showdown' },
  },
  {
    id: 'naruto',
    type: 'Event',
    game: 'BGMI',
    start: '2026-07-01',
    end: '2026-09-30',
    dateLabel: 'July to September 2026',
    title: 'Naruto collab',
    body: 'Parts of Erangel and Livik became the Hidden Leaf Village. Players used jutsu such as Rasengan and Chidori, and fought the Nine-Tails.',
  },
  {
    id: 'ferrari',
    type: 'Event',
    game: 'BGMI',
    start: '2026-07-01',
    end: '2026-09-30',
    dateLabel: 'July to September 2026',
    title: 'Ferrari collab',
    body: "Ferrari's first time in BGMI, with the Roma, Purosangue, LaFerrari and SF90 XX Spider.",
  },
]

export const datesToKnow: DateToKnow[] = [
  { date: '2026-12-18', game: 'BGMI', type: 'Event', label: 'Cryoveil Witch Gold Spin begins', targetId: 'cryoveil-witch-gold-spin' },
  { date: '2026-12-19', game: 'BGMI', type: 'Event', label: 'Team Popularity Battle begins', targetId: 'team-popularity-battle' },
  { date: '2026-12-26', game: 'BGMI', type: 'Event', label: 'Snow Festival ends', targetId: 'snow-festival' },
  { date: '2026-12-31', game: 'BGMI', type: 'Event', label: 'New Year countdown, 8 PM IST', targetId: 'new-year-countdown' },
  { date: '2027-01-06', game: 'League of Legends', type: 'News', label: 'Ranked season ends', targetId: 'lol-ranked-season-end' },
  { date: '2027-01-18', game: 'BGMI', type: 'Event', label: 'Arctic Chronicles and Erangel Subzero end', targetId: 'arctic-chronicles' },
]

export const faqs = [
  { q: 'Which games does this page cover?', a: 'BGMI, BGMI Air, VALORANT, League of Legends and Real Cricket.' },
  { q: 'Is BGMI Air out?', a: 'Yes. It launched on 10 December 2026 on Android and iPhone.' },
  { q: 'When does the League of Legends ranked season end?', a: 'On 6 January 2027 at 11:59 PM, local server time.' },
  { q: 'Which Gold Spins are in BGMI this season?', a: 'Greatwolf Fenrir, from 25 November to 31 December 2026, and Cryoveil Witch, from 18 December 2026 to 26 January 2027.' },
  { q: 'Samay Raina BGMI mein kab tak hai?', a: '18 January 2027 tak.' },
]

export function gamesInContent(): string[] {
  const found = new Set<string>([lead.game, ...news.map(n => n.game), ...events.map(e => e.game), ...datesToKnow.map(d => d.game)])
  const known = GAME_ORDER.filter(g => found.has(g))
  const extra = [...found].filter(g => !GAME_ORDER.includes(g)).sort()
  return [...known, ...extra]
}
