'use client'

import { useEffect, useState } from 'react'
import {
  UC_UP_START, MISSIONS_END, MISSIONS_URL, UC_URL, GOLD_SPIN_URL, NEWS_URL,
  ucUpStatus, copyFor, faqsFor, spendEvents, endOfDay, ucPacks, pricePerUc, bestValuePack,
  type Status,
} from './content'

const sections = [
  { id: 'dates', label: 'Dates' },
  { id: 'what-is-uc-up', label: 'What is UC UP' },
  { id: 'how-it-works', label: 'How it works' },
  { id: 'past-bonuses', label: 'Past bonuses' },
  { id: 'what-to-spend-on', label: 'What to spend on' },
  { id: 'uc-packs', label: 'UC packs' },
  { id: 'faqs', label: 'FAQs' },
]

const LARGE_CARDS = 4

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
        if (el && el.getBoundingClientRect().top <= 120) current = s.id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return active
}

function splitMs(ms: number) {
  const t = Math.max(0, Math.floor(ms / 1000))
  return { d: Math.floor(t / 86400), h: Math.floor((t % 86400) / 3600), m: Math.floor((t % 3600) / 60), s: t % 60 }
}

function Countdown({ ms }: { ms: number }) {
  const { d, h, m, s } = splitMs(ms)
  const parts = [['Days', d], ['Hours', h], ['Mins', m], ['Secs', s]] as const
  return (
    <div className="countdown" role="timer" aria-label="Time until UC UP starts">
      {parts.map(([label, value]) => (
        <div key={label} className="cd-cell">
          <span className="cd-value">{String(value).padStart(2, '0')}</span>
          <span className="cd-label">{label}</span>
        </div>
      ))}
    </div>
  )
}

function StatusPill({ status }: { status: Status }) {
  if (status === 'live') return <span className="pill pill-live"><span className="dot" aria-hidden="true" />Live now</span>
  if (status === 'upcoming') return <span className="pill pill-upcoming">Starts 25 December</span>
  return <span className="pill pill-ended">Ended</span>
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="fact">
      <span className="fact-label">{label}</span>
      <span className="fact-value">{value}</span>
    </div>
  )
}

const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`

export default function UcUpPage({ initialNow }: { initialNow: number }) {
  const now = useClock(initialNow)
  const active = useActiveSection()
  const status = ucUpStatus(now)
  const copy = copyFor(status)
  const faqs = faqsFor(status)
  const missionsOpen = now < MISSIONS_END
  const cards = spendEvents.filter(e => now < endOfDay(e.end))
  const best = bestValuePack()
  const left = splitMs(UC_UP_START - now)
  const currentUcUp = status === 'upcoming' ? 'Live until 24 December 2026' : 'Ended 24 December 2026'
  const linkShown = (href: string) => href !== MISSIONS_URL || missionsOpen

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

      <main className="wrap main">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <a href="https://www.swag.gg/">Home</a>
          <span className="crumb-sep" aria-hidden="true">›</span>
          <a href={NEWS_URL}>News and Events</a>
          <span className="crumb-sep" aria-hidden="true">›</span>
          <span aria-current="page">BGMI UC UP Event</span>
        </nav>

        <p className="kicker">BGMI UC UP</p>
        <h1 className="h1">BGMI UC UP Event: 25 December Date, How It Works and Bonus UC</h1>
        <div className="meta-row">
          <span className="updated">Updated 22 December 2026</span>
          <StatusPill status={status} />
        </div>

        <section className={`hero hero-${status}`} aria-label="UC UP countdown">
          <div className="hero-main">
            <p className="panel-kicker">{status === 'upcoming' ? 'Next BGMI UC UP' : 'BGMI UC UP'}</p>
            {status === 'upcoming' && (
              <>
                <p className="hero-status">Starts 25 December</p>
                <Countdown ms={UC_UP_START - now} />
                <p className="hero-sub">The current UC UP runs until 24 December.</p>
              </>
            )}
            {status === 'live' && (
              <>
                <p className="hero-status hero-status-live"><span className="dot dot-lg" aria-hidden="true" />Live now</p>
                <p className="hero-ends">Ends 11 January 2027</p>
              </>
            )}
            {status === 'ended' && (
              <>
                <p className="hero-status hero-status-ended">Ended</p>
                <p className="hero-sub">The last UC UP ran from 25 December 2026 to 11 January 2027.</p>
              </>
            )}
          </div>
          <div className="hero-facts">
            <Fact label="Starts" value="25 Dec 2026, 5:30 AM IST" />
            <Fact label="Ends" value="11 Jan 2027" />
          </div>
        </section>

        <div className="two-col">
          <div className="content">
            <nav className="section-nav" aria-label="On this page">
              <div className="section-nav-inner">
                {sections.map(s => (cards.length || s.id !== 'what-to-spend-on') && (
                  <a key={s.id} href={`#${s.id}`} className={`chip${active === s.id ? ' chip-active' : ''}`}>{s.label}</a>
                ))}
              </div>
            </nav>

            <div className="text-col">
              <p className="intro">
                {copy.introFirst} During UC UP, players get bonus UC inside BGMI when they top up. Here is how it works, what past UC UPs gave, and what is worth your UC this season.
              </p>
              <div className="actions">
                <a className="btn btn-lime" href={UC_URL}>Check UC packs</a>
                {missionsOpen && <a className="btn btn-grey" href={MISSIONS_URL}>Win UC free</a>}
              </div>
            </div>

            <section id="dates" className="section">
              <h2 className="h2">UC UP dates</h2>
              <div className="facts-row">
                <Fact label={status === 'upcoming' ? 'Next UC UP' : 'Started'} value="25 December 2026, 5:30 AM IST" />
                <Fact label="Ends" value="11 January 2027" />
                <Fact label="Current UC UP" value={currentUcUp} />
              </div>
            </section>

            <section id="what-is-uc-up" className="section text-col">
              <h2 className="h2">What is the BGMI UC UP event?</h2>
              <p className="body">
                UC UP is a limited-time promotion in Battlegrounds Mobile India. While it runs, players get bonus UC inside the game when they top up. It comes back several times a year, and each one has its own rewards and rules, shown on the UC UP event page in BGMI.
              </p>
              <div className="highlight">
                <p className="highlight-title">Are the rewards for this UC UP public yet?</p>
                <p>No. KRAFTON has not published the reward tiers for the 25 December UC UP. Open the UC UP event in BGMI once it starts to see the exact bonuses and which purchases count.</p>
              </div>
            </section>

            <section id="how-it-works" className="section text-col">
              <h2 className="h2">How UC UP works</h2>
              <ol className="steps">
                {[
                  'Open the UC UP event in BGMI while it is live.',
                  'Check the top-up milestones and the bonus for each one.',
                  'Top up UC.',
                  'Go back to the event page and claim your bonus.',
                ].map((s, i) => (
                  <li key={s} className="step">
                    <span className="step-num" aria-hidden="true">{i + 1}</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ol>
              <p className="note"><strong>Note:</strong> This is how guides such as GamingOnPhone have described past UC UP events.</p>
            </section>

            <section id="past-bonuses" className="section text-col">
              <h2 className="h2">What past UC UP events gave</h2>
              <div className="past-panel">
                <p className="panel-kicker">From past events, not this one</p>
                <p className="body">
                  BGMI does not publish UC UP tiers in advance, and they can change each time. These are the tiers GamingOnPhone reported for an earlier UC UP, called the Gold Spin Edition. Use them only as a rough idea.
                </p>
                <div className="table-wrap">
                  <table className="table">
                    <thead>
                      <tr><th scope="col">Top up</th><th scope="col">Bonus reported</th></tr>
                    </thead>
                    <tbody>
                      <tr><td>60 UC</td><td>60 bonus UC</td></tr>
                      <tr><td>1,500 UC</td><td>UC UP Bonus Pack 1: 220 to 900 UC</td></tr>
                      <tr><td>18,000 UC (all tiers)</td><td>Up to 14,880 bonus UC in total</td></tr>
                    </tbody>
                  </table>
                </div>
                <p className="tip">
                  Vortex Gaming reported that in the March 2026 UC UP, buying a higher tier also gave you the rewards of the lower tiers, and that only certain purchases counted. Check the rules in the game for this UC UP.
                </p>
                <p className="small">Sources: GamingOnPhone, Vortex Gaming.</p>
              </div>
            </section>

            {cards.length > 0 && (
              <section id="what-to-spend-on" className="section">
                <h2 className="h2">What to spend UC on this season</h2>
                <div className="spend-grid">
                  {cards.map((e, i) => (
                    <article key={e.name} className={`spend-card${i < LARGE_CARDS ? ' spend-large' : ' spend-small'}${i === 0 ? ' spend-featured' : ''}`}>
                      <span className="spend-num">{String(i + 1).padStart(2, '0')}</span>
                      <h3 className="spend-title">{e.name}</h3>
                      <p className="spend-end">{e.endLabel}</p>
                      <p className="spend-body">{e.body}</p>
                      {e.link && linkShown(e.link.href) && (
                        <a className="text-link" href={e.link.href}>{e.link.label} →</a>
                      )}
                    </article>
                  ))}
                </div>
              </section>
            )}

            <section id="uc-packs" className="section">
              <h2 className="h2">BGMI UC packs on Swag</h2>
              <p className="body text-col">
                Every pack on Swag includes bonus UC, and eligible purchases get cashback. The {best.uc.toLocaleString('en-IN')} UC pack gives the most UC per rupee.
              </p>
              <div className="table-wrap">
                <table className="table">
                  <thead>
                    <tr><th scope="col">UC pack</th><th scope="col">Price</th><th scope="col">Price per UC</th></tr>
                  </thead>
                  <tbody>
                    {ucPacks.map(p => (
                      <tr key={p.uc} className={p === best ? 'row-best' : undefined}>
                        <td>
                          <span className="pack-name">{p.uc.toLocaleString('en-IN')} + {p.bonus.toLocaleString('en-IN')} bonus UC</span>
                          {p === best && <span className="best-tag">Best value</span>}
                        </td>
                        <td>{inr(p.price)}</td>
                        <td>₹{pricePerUc(p).toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="small">Prices on Swag as of 22 December 2026. The checkout always shows the current price.</p>
              <ol className="steps steps-inline">
                {['Enter your numeric BGMI User ID', 'Pick a pack', 'Pay by UPI, card or net banking'].map((s, i) => (
                  <li key={s} className="step">
                    <span className="step-num" aria-hidden="true">{i + 1}</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ol>
              <p className="body text-col">UC is usually credited within a few minutes. You never need to share a password or OTP.</p>
              <div className="actions">
                <a className="btn btn-lime" href={UC_URL}>Buy BGMI UC</a>
              </div>
            </section>

            {missionsOpen && (
              <section className="section win-panel" aria-labelledby="win-uc-free">
                <h2 id="win-uc-free" className="win-title">Win UC free</h2>
                <p className="win-text">
                  Not ready to top up? Samay&apos;s Crazzzy Missions on Swag is free to join until 10 January 2027. Play BGMI or BGMI Air, earn tickets and enter draws for UC packs, vouchers and cashback.
                </p>
                <a className="btn btn-dark" href={MISSIONS_URL}>Join for free</a>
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

          <aside className="side-panel" aria-label="UC UP at a glance">
            <div className="panel">
              <p className="panel-kicker">BGMI UC UP</p>
              {status === 'upcoming' && (
                <>
                  <p className="panel-status">Starts 25 December</p>
                  <p className="panel-sub">{left.d}d {left.h}h {left.m}m left</p>
                </>
              )}
              {status === 'live' && (
                <>
                  <p className="panel-status panel-status-live"><span className="dot" aria-hidden="true" />Live now</p>
                  <p className="panel-sub">Ends 11 January 2027</p>
                </>
              )}
              {status === 'ended' && <p className="panel-status panel-status-ended">Ended</p>}
              <div className="panel-facts">
                <Fact label="Starts" value="25 Dec, 5:30 AM" />
                <Fact label="Ends" value="11 Jan 2027" />
                <Fact label="Current UC UP" value={status === 'upcoming' ? 'Until 24 Dec' : 'Ended 24 Dec'} />
                <Fact label="Bonus tiers" value="Not public yet" />
              </div>
              <a className="btn btn-lime btn-block" href={UC_URL}>Check UC packs</a>
              {missionsOpen && <a className="btn btn-grey btn-block" href={MISSIONS_URL}>Win UC free</a>}
            </div>
          </aside>
        </div>

        <section className="section more">
          <div className="more-head">
            <h2 className="h2">More news and events</h2>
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
      </main>

      <footer className="site-footer">
        <div className="wrap footer-inner">
          <img src="/swag-logo.png" alt="Swag" width={297} height={78} className="logo logo-sm" />
          <a className="view-all" href={NEWS_URL}>News and Events</a>
        </div>
      </footer>
    </div>
  )
}
