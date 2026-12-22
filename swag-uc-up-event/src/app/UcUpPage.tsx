'use client'

import { useEffect, useState, type ReactNode } from 'react'
import {
  UC_UP_START, UC_UP_COUNTDOWN_END, CURRENT_UC_UP_END, MISSIONS_END,
  MISSIONS_URL, UC_URL, GOLD_SPIN_URL, NEWS_URL,
  ucUpStatus, introFor, faqsFor, deadlines, duringUcUp, bigDrops, smallDrops, endedLast, ucPacks,
  type Status,
} from './content'

const sections = [
  { id: 'what-is-uc-up', label: 'What is UC UP' },
  { id: 'how-it-works', label: 'How it works' },
  { id: 'deadlines', label: 'Deadlines' },
  { id: 'best-items', label: 'Best items' },
  { id: 'plan-your-uc', label: 'Plan your UC' },
  { id: 'uc-packs', label: 'UC packs' },
  { id: 'faqs', label: 'FAQs' },
]

function useClock(initialNow: number) {
  const [now, setNow] = useState(initialNow)
  useEffect(() => {
    // Keeps a ?today= preview ticking from the simulated time.
    const offset = initialNow - Date.now()
    const id = setInterval(() => setNow(Date.now() + offset), 1000)
    return () => clearInterval(id)
  }, [initialNow])
  return now
}

function useActiveSection() {
  const [active, setActive] = useState('')
  useEffect(() => {
    const onScroll = () => {
      let current = ''
      for (const s of sections) {
        const el = document.getElementById(s.id)
        if (el && el.getBoundingClientRect().top <= 140) current = s.id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => {
    const bar = document.querySelector<HTMLElement>('.section-nav-inner')
    const chip = bar?.querySelector<HTMLElement>('.chip-active')
    if (!bar || !chip) return
    const left = chip.offsetLeft - bar.offsetLeft
    if (left < bar.scrollLeft || left + chip.offsetWidth > bar.scrollLeft + bar.clientWidth) {
      bar.scrollTo({ left: left - 16, behavior: 'smooth' })
    }
  }, [active])
  return active
}

function splitMs(ms: number) {
  const t = Math.max(0, Math.floor(ms / 1000))
  return { d: Math.floor(t / 86400), h: Math.floor((t % 86400) / 3600), m: Math.floor((t % 3600) / 60), s: t % 60 }
}

const pad = (n: number) => String(n).padStart(2, '0')

function Icon({ name }: { name: 'target' | 'clock' | 'eye' | 'limit' | 'id' | 'pack' | 'pay' }) {
  const paths: Record<string, ReactNode> = {
    target: <><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="4" /><circle cx="12" cy="12" r="0.5" /></>,
    clock: <><circle cx="12" cy="12" r="8" /><path d="M12 8v4l3 2" /></>,
    eye: <><path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z" /><circle cx="12" cy="12" r="2.5" /></>,
    limit: <><path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z" /><path d="M9 12h6" /></>,
    id: <><rect x="3" y="5" width="18" height="14" rx="2" /><circle cx="9" cy="11" r="2" /><path d="M6 16c.6-1.4 1.7-2 3-2s2.4.6 3 2M14 10h4M14 13h3" /></>,
    pack: <><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" /><path d="M4 7.5l8 4.5 8-4.5M12 12v9" /></>,
    pay: <><rect x="3" y="6" width="18" height="12" rx="2" /><path d="M3 10h18M7 15h3" /></>,
  }
  return (
    <svg className="icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  )
}

function StatusPill({ status }: { status: Status }) {
  if (status === 'live') return <span className="pill pill-live"><span className="dot" aria-hidden="true" />Live now</span>
  if (status === 'upcoming') return <span className="pill pill-upcoming">Starts 25 December</span>
  return <span className="pill pill-ended">Ended</span>
}

function Countdown({ ms, label }: { ms: number; label: string }) {
  const { d, h, m, s } = splitMs(ms)
  return (
    <div className="countdown" role="timer" aria-label={label}>
      {([['Days', d], ['Hours', h], ['Mins', m], ['Secs', s]] as const).map(([unit, v]) => (
        <div key={unit} className="cd-cell">
          <span className="cd-value">{pad(v)}</span>
          <span className="cd-label">{unit}</span>
        </div>
      ))}
    </div>
  )
}

function Sidebar({ status, now, missionsOpen, className }: { status: Status; now: number; missionsOpen: boolean; className: string }) {
  const target = status === 'upcoming' ? UC_UP_START : UC_UP_COUNTDOWN_END
  const { d, h, m } = splitMs(target - now)
  return (
    <aside className={className} aria-label="BGMI UC UP at a glance">
      <div className="panel">
        <p className="panel-title">BGMI UC UP</p>
        {status === 'upcoming' && (
          <>
            <p className="panel-status">Starts 25 December</p>
            <p className="panel-sub">{d}d {h}h {m}m to go</p>
          </>
        )}
        {status === 'live' && (
          <>
            <p className="panel-status panel-status-live"><span className="dot" aria-hidden="true" />Live now</p>
            <p className="panel-sub">{d}d {h}h {m}m left</p>
          </>
        )}
        {status === 'ended' && <p className="panel-status panel-status-ended">Ended</p>}
        <dl className="panel-facts">
          <div className="fact"><dt>Starts</dt><dd>25 Dec 2026, 5:30 AM IST</dd></div>
          <div className="fact"><dt>Ends</dt><dd>11 Jan 2027</dd></div>
          <div className="fact fact-wide"><dt>Bonus tiers</dt><dd>Shown in BGMI on 25 Dec</dd></div>
        </dl>
        <a className="btn btn-lime btn-block" href={UC_URL}>Check UC packs</a>
        {missionsOpen && <a className="panel-link" href={MISSIONS_URL}>Win UC free</a>}
      </div>
    </aside>
  )
}

export default function UcUpPage({ initialNow }: { initialNow: number }) {
  const now = useClock(initialNow)
  const active = useActiveSection()
  const status = ucUpStatus(now)
  const faqs = faqsFor(status)
  const missionsOpen = now < MISSIONS_END
  const timeline = endedLast(deadlines, now)
  const big = endedLast(bigDrops, now)
  const small = endedLast(smallDrops, now)
  const currentUcUp = now < CURRENT_UC_UP_END ? 'Ends 24 December 2026' : 'Ended 24 December 2026'
  const linkShown = (href: string) => href !== MISSIONS_URL || missionsOpen

  const facts: [string, string][] = [
    ['Event', 'BGMI UC UP'],
    ['Starts', '25 December 2026, 5:30 AM IST'],
    ['Ends', '11 January 2027'],
    ['Length', '18 days'],
    ['What you get', 'Bonus UC when you top up'],
    ['Bonus tiers', 'Shown in BGMI on 25 December'],
    ['Season', 'BGMI 4.7'],
    ['Current UC UP', currentUcUp],
  ]

  return (
    <div className="site">
      <header className="site-header">
        <div className="wrap header-inner">
          <a href="https://www.swag.gg/" aria-label="Swag home">
            <img src="/swag-logo.png" alt="Swag" width={297} height={78} className="logo" />
          </a>
          <a href="https://www.swag.gg/" className="btn btn-lime btn-sm">Get Started</a>
        </div>
      </header>

      <div className="wrap">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <a href="https://www.swag.gg/">Home</a>
          <span className="crumb-sep" aria-hidden="true">›</span>
          <a href={NEWS_URL}>News and Events</a>
          <span className="crumb-sep" aria-hidden="true">›</span>
          <span aria-current="page">BGMI UC UP Event</span>
        </nav>

        <p className="kicker">BGMI UC UP</p>
        <h1 className="h1">BGMI UC UP Event: 25 December Date, How It Works and What to Spend On</h1>
        <div className="meta-row">
          <span className="updated">Updated 22 December 2026</span>
          <StatusPill status={status} />
        </div>

        <section className={`hero hero-${status}`} aria-label="UC UP countdown">
          <div className="hero-main">
            <StatusPill status={status} />
            {status === 'upcoming' && (
              <>
                <Countdown ms={UC_UP_START - now} label="Time until UC UP starts" />
                <p className="hero-line">The current UC UP runs until 24 December.</p>
              </>
            )}
            {status === 'live' && (
              <>
                <Countdown ms={UC_UP_COUNTDOWN_END - now} label="Time until UC UP ends" />
                <p className="hero-line">Ends 11 January 2027</p>
              </>
            )}
            {status === 'ended' && (
              <p className="hero-ended">25 December 2026 to 11 January 2027</p>
            )}
          </div>
          <dl className="hero-dates">
            <div className="hero-date"><dt>Starts</dt><dd>25 Dec 2026, 5:30 AM IST</dd></div>
            <div className="hero-date"><dt>Ends</dt><dd>11 Jan 2027, 11:59 PM IST</dd></div>
          </dl>
        </section>
      </div>

      <nav className="section-nav" aria-label="On this page">
        <div className="wrap">
          <div className="section-nav-inner">
            {sections.map(s => (
              <a key={s.id} href={`#${s.id}`} className={`chip${active === s.id ? ' chip-active' : ''}`}>{s.label}</a>
            ))}
          </div>
        </div>
      </nav>

      <main className="wrap two-col">
        <div className="content">
          <div className="text-col">
            <p className="intro">{introFor(status)}</p>
            <div className="actions">
              <a className="btn btn-lime" href={UC_URL}>Check UC packs</a>
              {missionsOpen && <a className="btn btn-outline" href={MISSIONS_URL}>Win UC free</a>}
            </div>
          </div>

          <Sidebar status={status} now={now} missionsOpen={missionsOpen} className="sidebar sidebar-inline" />

          <dl className="fact-strip" aria-label="Quick facts">
            {facts.map(([label, value]) => (
              <div key={label} className="tile">
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>

          <section id="what-is-uc-up" className="section">
            <h2 className="h2">What is the BGMI UC UP event?</h2>
            <div className="text-col">
              <p className="body">
                UC UP is a limited-time top-up promotion in Battlegrounds Mobile India. While it runs, players receive bonus UC inside the game when they top up their accounts. UC is BGMI&apos;s premium currency, used for spins, the Royale Pass, outfits and weapon skins, so a bonus on top of every top-up means more spins for the same money.
              </p>
              <p className="body">
                UC UP is not a single fixed offer. It returns several times a year, and each one comes with its own bonus levels and rules, which appear on the UC UP event page inside BGMI when it goes live.
              </p>
            </div>
            <div className="highlight-pair">
              <div className="highlight">
                <p className="highlight-title">Is UC UP free UC?</p>
                <p>No. UC UP adds bonus UC on top of UC you buy during the event. If you want a chance at UC without buying, Swag Missions is free to join.</p>
              </div>
              <div className="highlight">
                <p className="highlight-title">When will the bonus levels be known?</p>
                <p>KRAFTON shows the bonus levels for this UC UP inside BGMI when it starts on 25 December. Check them before you top up.</p>
              </div>
            </div>
          </section>

          <section id="how-it-works" className="section text-col">
            <h2 className="h2">How UC UP works</h2>
            <ol className="steps">
              {[
                ['Open the event', 'From 25 December, 5:30 AM IST, open the UC UP event in BGMI.'],
                ['Check the bonus levels', 'The event page shows how much you need to top up and the bonus UC you get at each level.'],
                ['Top up UC', 'Top up the amount that matches the level you want.'],
                ['Claim your bonus', 'Go back to the UC UP event page and collect your bonus UC.'],
              ].map(([title, line], i) => (
                <li key={title} className="step">
                  <span className="step-num" aria-hidden="true">{i + 1}</span>
                  <div>
                    <p className="step-title">{title}</p>
                    <p className="step-line">{line}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="note">The exact levels, bonuses and which purchases count are set by BGMI for each UC UP. Always check the event page in the game.</p>
          </section>

          <section id="deadlines" className="section text-col">
            <h2 className="h2">Deadlines during UC UP</h2>
            <p className="body">Greatwolf Fenrir ends during UC UP, on 31 December. IVE, Bentley, Godzilla and Samay Raina end within a week after UC UP. If you want something from them, spin before the date below.</p>
            <ol className="timeline">
              {timeline.map(t => (
                <li key={t.title} className={`tl-row${t.ended ? ' is-ended' : ''}`}>
                  <span className="tl-dot" aria-hidden="true" />
                  <div className="tl-head">
                    <time className="tl-date" dateTime={t.end}>{t.dateLabel}</time>
                    {t.ended ? <span className="tag tag-ended">Ended</span> : duringUcUp(t.end) && <span className="tag tag-during">During UC UP</span>}
                  </div>
                  <p className="tl-title">{t.title}</p>
                  <p className="tl-line">{t.line}</p>
                </li>
              ))}
            </ol>
            <p className="small">The current UC UP ends on 24 December. The next one runs from 25 December to 11 January.</p>
          </section>

          <section id="best-items" className="section">
            <h2 className="h2">The best items to spend UC on during UC UP</h2>
            <p className="body text-col">These are the biggest drops live during UC UP, with everything in each one.</p>
            <div className="drop-grid">
              {big.map(d => (
                <article key={d.name} className={`drop-card${d.ended ? ' is-ended' : ''}`}>
                  <div className="drop-head">
                    <h3 className="drop-title">{d.name}</h3>
                    <span className={`tag ${d.ended ? 'tag-ended' : 'tag-date'}`}>{d.ended ? 'Ended' : d.endLabel}</span>
                  </div>
                  <p className="drop-line">{d.line}</p>
                  <ul className="chips" aria-label={`Items in ${d.name}`}>
                    {d.items!.map(item => <li key={item} className="item-chip">{item}</li>)}
                  </ul>
                  {d.link && !d.ended && linkShown(d.link.href) && (
                    <a className="text-link" href={d.link.href}>{d.link.label} →</a>
                  )}
                </article>
              ))}
            </div>
            <div className="small-grid">
              {small.map(d => (
                <article key={d.name} className={`small-card${d.ended ? ' is-ended' : ''}`}>
                  <span className={`tag ${d.ended ? 'tag-ended' : 'tag-date'}`}>{d.ended ? 'Ended' : d.endLabel}</span>
                  <h3 className="small-title">{d.name}</h3>
                  <p className="small-line">{d.line}</p>
                </article>
              ))}
            </div>
          </section>

          <section id="plan-your-uc" className="section">
            <h2 className="h2">How to plan your UC for UC UP</h2>
            <div className="advice-grid">
              {([
                ['target', 'Pick your target first', 'Decide which set or skin you want from the list above before 25 December, so you know how much UC you need.'],
                ['clock', 'Watch the deadlines', 'Greatwolf Fenrir ends on 31 December, during UC UP. Godzilla, Bentley and Samay Raina end a few days after UC UP does.'],
                ['eye', 'Check the levels on 25 December', 'Open the UC UP event page in BGMI and see the bonus at each level before you buy.'],
                ['limit', 'Set a limit', 'Spins are luck-based. Decide what you are happy to spend, top up only that, and stop there.'],
              ] as const).map(([icon, title, line]) => (
                <div key={title} className="advice">
                  <span className="advice-icon"><Icon name={icon} /></span>
                  <p className="advice-title">{title}</p>
                  <p className="advice-line">{line}</p>
                </div>
              ))}
            </div>
            <div className="actions">
              <a className="btn btn-lime" href={UC_URL}>Check UC packs on Swag</a>
            </div>
          </section>

          <section id="uc-packs" className="section">
            <h2 className="h2">BGMI UC packs on Swag</h2>
            <p className="body text-col">Every pack on Swag includes bonus UC, and eligible purchases get cashback. The 6,000 UC pack gives the most UC per rupee.</p>
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr><th scope="col">UC pack</th><th scope="col">Price</th><th scope="col">Price per UC</th></tr>
                </thead>
                <tbody>
                  {ucPacks.map(p => (
                    <tr key={p.name} className={p.best ? 'row-best' : undefined}>
                      <td>
                        <span className="pack-name">{p.name}</span>
                        {p.best && <span className="best-tag">Best value</span>}
                      </td>
                      <td>{p.price}</td>
                      <td>{p.perUc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="small">Prices on Swag as of 22 December 2026. The checkout always shows the current price.</p>
            <div className="buy-steps">
              {([
                ['id', 'Enter your numeric BGMI User ID'],
                ['pack', 'Pick a pack'],
                ['pay', 'Pay by UPI, card or net banking'],
              ] as const).map(([icon, label], i) => (
                <div key={label} className="buy-step">
                  <span className="buy-icon"><Icon name={icon} /></span>
                  <span className="buy-num">Step {i + 1}</span>
                  <span className="buy-label">{label}</span>
                </div>
              ))}
            </div>
            <p className="body text-col">UC is usually credited within a few minutes. You never need to share your BGMI password or an OTP.</p>
            <div className="actions">
              <a className="btn btn-lime" href={UC_URL}>Buy BGMI UC</a>
            </div>
          </section>

          {missionsOpen && (
            <section className="section win-panel" aria-labelledby="win-uc">
              <h2 id="win-uc" className="win-title">Want UC without topping up?</h2>
              <p className="win-text">
                Samay&apos;s Crazzzy Missions on Swag is free to join until 10 January 2027. Play BGMI or BGMI Air, earn tickets and enter draws for UC packs up to 6,000 + 2,400 UC, plus vouchers and Swag Wallet cashback.
              </p>
              <a className="btn btn-lime" href={MISSIONS_URL}>Join for free</a>
            </section>
          )}

          <section id="faqs" className="section faq-card">
            <h2 className="h2">FAQs</h2>
            <div className="faq-list">
              {faqs.map((f, i) => (
                <details key={f.q} className="faq" open={i === 0}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </section>
        </div>

        <Sidebar status={status} now={now} missionsOpen={missionsOpen} className="sidebar sidebar-desktop" />
      </main>

      <section className="wrap more" aria-labelledby="more">
        <div className="more-head">
          <h2 id="more" className="h2">More news and events</h2>
          <a className="view-all" href={NEWS_URL}>View all</a>
        </div>
        <div className="more-grid">
          {[
            { name: 'Cryoveil Witch Gold Spin', href: GOLD_SPIN_URL },
            { name: "Samay's Crazzzy Missions", href: MISSIONS_URL },
            { name: 'All news and events', href: NEWS_URL },
          ].map(c => (
            <a key={c.name} href={c.href} className="more-card">
              <span className="more-title">{c.name}</span>
              <span className="more-arrow" aria-hidden="true">→</span>
            </a>
          ))}
        </div>
      </section>

      <footer className="site-footer">
        <div className="wrap footer-inner">
          <img src="/swag-logo.png" alt="Swag" width={297} height={78} className="logo logo-sm" />
          <a className="view-all" href={NEWS_URL}>News and Events</a>
        </div>
      </footer>
    </div>
  )
}
