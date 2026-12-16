'use client'

import { useState, useEffect, useRef } from 'react'

const EVENT_START = new Date('2026-12-18T00:00:00Z')
const EVENT_END = new Date('2027-01-26T23:59:59Z')

function useEventStatus() {
  const [status, setStatus] = useState<'upcoming' | 'live' | 'ended'>('upcoming')
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, mins: 0 })

  useEffect(() => {
    const updateStatus = () => {
      const now = new Date()
      if (now < EVENT_START) {
        setStatus('upcoming')
        const diff = EVENT_START.getTime() - now.getTime()
        setCountdown({
          days: Math.floor(diff / (1000 * 60 * 60 * 24)),
          hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          mins: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        })
      } else if (now <= EVENT_END) {
        setStatus('live')
        setCountdown({ days: 0, hours: 0, mins: 0 })
      } else {
        setStatus('ended')
        setCountdown({ days: 0, hours: 0, mins: 0 })
      }
    }
    updateStatus()
    const interval = setInterval(updateStatus, 60000)
    return () => clearInterval(interval)
  }, [])

  return { status, countdown }
}

function useScrolledPastBanner() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 400)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
  return scrolled
}

const items = [
  { name: 'Cryoveil Witch Set', desc: 'The flowing blue gown and crystal ice arm. This is the main prize.', large: true },
  { name: 'Cryoveil Witch - Groza (Lv. 1)', desc: 'The matching weapon skin. It starts at Level 1 and can be upgraded.', large: true },
  { name: 'Rimeflow Squid Glider', desc: 'A giant ice squid with long, frosty tentacles. Your character stands on its back as you glide in.', large: true },
  { name: 'Cryoveil Witch Cover', desc: 'The headpiece that goes with the set.', large: false },
  { name: 'Cryoveil Witch Backpack', desc: 'A backpack skin that completes the look.', large: false },
  { name: 'Cryoveil Witch Grenade', desc: 'A matching grenade skin.', large: false },
  { name: 'Cryoveil Witch Molotov Cocktail', desc: 'A matching Molotov skin.', large: false },
]

const timeline = [
  { month: 'May 2026', name: 'Spartan' },
  { month: 'June 2026', name: 'Aberrant Aphrodite', note: ' with an M16A4 skin' },
  { month: 'July 2026', name: 'Naruto' },
  { month: 'August 2026', name: 'Phantasia Siren' },
  { month: 'September 2026', name: 'Platinum Soulmeister, Cosmic Inquisitor and Spectral Swan' },
  { month: 'October 2026', name: 'Sanguine Sonata and Crimson Nemesis' },
  { month: 'November 2026', name: 'Greatwolf Fenrir', note: ' with an S12K skin' },
  { month: 'December 2026', name: 'Cryoveil Witch', note: ' with a Groza skin', highlight: true },
]

const faqs = [
  { q: 'When does the Cryoveil Witch Gold Spin start in BGMI?', a: 'It starts on 18 December 2026 at 5:30 AM IST.' },
  { q: 'When does it end?', a: 'It ends on 26 January 2027.' },
  { q: 'Cryoveil Witch Gold Spin kab aayega?', a: 'Yeh Gold Spin BGMI mein 18 December 2026 se 26 January 2027 tak hai.' },
  { q: 'What is the main reward?', a: 'The Cryoveil Witch Set, along with an upgradable Groza skin.' },
  { q: 'How much UC does it cost?', a: "BGMI's pre-order screen listed 10 draws at a regular price of 540 UC. Check the event page in BGMI for the current price." },
  { q: 'What does the Cryoveil Witch look like?', a: 'She is an ice sorceress with silver-blue hair, an ice crown, a flowing blue gown and an arm made of glowing ice.' },
  { q: 'Does the Cryoveil Witch Set make you stronger?', a: 'No. It is cosmetic only.' },
  { q: 'Where can I find the Groza in a match?', a: 'Look for it in airdrops.' },
]

const sections = [
  { id: 'set', label: 'The set' },
  { id: 'items', label: 'Items' },
  { id: 'groza', label: 'Groza' },
  { id: 'how-it-works', label: 'How it works' },
  { id: 'uc-plan', label: 'UC plan' },
  { id: 'compare', label: 'Compare' },
  { id: 'faqs', label: 'FAQs' },
]

export default function GoldSpinPage() {
  const { status, countdown } = useEventStatus()
  const scrolledPastBanner = useScrolledPastBanner()
  const [openFaq, setOpenFaq] = useState(0)
  const [activeSection, setActiveSection] = useState('')
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      const sectionEls = sections.map(s => document.getElementById(s.id)).filter(Boolean)
      for (let i = sectionEls.length - 1; i >= 0; i--) {
        const el = sectionEls[i]
        if (el && el.getBoundingClientRect().top <= 150) {
          setActiveSection(sections[i].id)
          return
        }
      }
      setActiveSection('')
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const countdownStr = `${countdown.days}d ${countdown.hours}h ${countdown.mins}m`
  const shortCountdown = `${countdown.days}d ${countdown.hours}h`
  const ctaText = status === 'live' ? 'Buy BGMI UC' : 'Get UC ready'

  return (
    <div className="page">
      <style jsx global>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; scroll-padding-top: 100px; }
        body { background: #141314; color: #f6f6f7; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 16px; line-height: 1.6; }
        a { color: inherit; text-decoration: none; }
        .page { min-height: 100vh; }
        .container { max-width: 1100px; margin: 0 auto; padding: 0 20px; }
        .card { background: #1c1d1f; border-radius: 16px; }
        .lime-btn { background: #c2f800; color: #141314; padding: 14px 28px; border-radius: 999px; font-weight: 600; font-size: 15px; display: inline-block; border: none; cursor: pointer; text-align: center; }
        .lime-btn:hover { background: #d4ff33; }
        .ghost-btn { background: #27282b; color: #f6f6f7; padding: 14px 28px; border-radius: 999px; font-weight: 600; font-size: 15px; display: inline-block; border: 1px solid #3a3b3e; }
        .ghost-btn:hover { background: #2f3033; }
        .text-link { color: #c2f800; }
        .text-link:hover { text-decoration: underline; }
        .text-muted { color: #9a9b9e; }
        h2 { font-size: 24px; font-weight: 700; margin-bottom: 20px; }
        .two-col { display: grid; grid-template-columns: 1fr 320px; gap: 40px; }
        .side-panel { position: sticky; top: 100px; height: fit-content; }
        @media (max-width: 1023px) {
          .two-col { grid-template-columns: 1fr; }
          .side-panel { display: none; }
          .desktop-only { display: none !important; }
        }
        @media (min-width: 1024px) {
          .mobile-only { display: none !important; }
        }
        @media (max-width: 768px) {
          body { font-size: 16px; }
          h2 { font-size: 20px; }
          .container { padding: 0 16px; }
          h1 { font-size: 26px !important; }
        }
      `}</style>

      {/* Header */}
      <header style={{ borderBottom: '1px solid #27282b' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 20px' }}>
          <a href="https://www.swag.gg">
            <img src="/swag-logo.png" alt="Swag" style={{ height: '28px', width: 'auto' }} />
          </a>
          <a href="https://www.swag.gg" className="lime-btn" style={{ padding: '10px 20px', fontSize: '14px' }}>Get Started</a>
        </div>
      </header>

      <main className="container" style={{ paddingTop: '24px', paddingBottom: '100px' }}>
        {/* Breadcrumb */}
        <nav style={{ marginBottom: '16px', fontSize: '14px' }} className="text-muted">
          <a href="https://www.swag.gg">Home</a>
          <span style={{ margin: '0 8px' }}>/</span>
          <a href="https://bgmi-events.apps.grok.bot/">News and Events</a>
          <span style={{ margin: '0 8px' }}>/</span>
          <span style={{ color: '#f6f6f7' }}>Cryoveil Witch Gold Spin</span>
        </nav>

        {/* H1 */}
        <h1 style={{ fontSize: '32px', fontWeight: 700, lineHeight: 1.3, marginBottom: '12px' }}>
          BGMI Cryoveil Witch Gold Spin: Date, Items, Groza Skin and UC Guide
        </h1>

        {/* Updated line + Status */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px', flexWrap: 'wrap' }}>
          <span className="text-muted" style={{ fontSize: '14px' }}>Updated 18 December 2026</span>
          {status === 'upcoming' && (
            <span style={{ background: '#27282b', padding: '6px 14px', borderRadius: '999px', fontSize: '13px', fontWeight: 600 }}>
              Starts 18 December
            </span>
          )}
          {status === 'live' && (
            <span style={{ background: '#c2f800', color: '#141314', padding: '6px 14px', borderRadius: '999px', fontSize: '13px', fontWeight: 600 }}>
              Live now
            </span>
          )}
          {status === 'ended' && (
            <span style={{ background: '#27282b', padding: '6px 14px', borderRadius: '999px', fontSize: '13px', fontWeight: 600 }}>
              Ended
            </span>
          )}
        </div>

        {/* Banner with gradient background */}
        <div style={{ 
          borderRadius: '20px', 
          overflow: 'hidden', 
          marginBottom: '32px',
          background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
          padding: '20px',
        }}>
          <picture>
            <source media="(max-width: 767px)" srcSet="/cryoveil-witch-square.png" />
            <img
              src="/cryoveil-witch-wide.png"
              alt="Cryoveil Witch Ultimate Set - ice sorceress with silver-blue hair, ice crown, and flowing blue gown for BGMI Gold Spin"
              style={{ width: '100%', height: 'auto', display: 'block', borderRadius: '12px' }}
              width={1200}
              height={251}
              fetchPriority="high"
            />
          </picture>
        </div>

        {/* Two Column Layout */}
        <div className="two-col">
          {/* Left Column */}
          <div ref={contentRef}>
            {/* Sticky Section Nav */}
            <nav style={{ position: 'sticky', top: 0, background: '#141314', zIndex: 100, padding: '12px 0', marginBottom: '24px', borderBottom: '1px solid #27282b' }}>
              <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px' }}>
                {sections.map(s => (
                  <button
                    key={s.id}
                    onClick={() => scrollTo(s.id)}
                    style={{ 
                      background: activeSection === s.id ? '#c2f800' : '#1c1d1f', 
                      border: 'none', 
                      color: activeSection === s.id ? '#141314' : '#f6f6f7', 
                      padding: '8px 16px', 
                      borderRadius: '999px', 
                      fontSize: '13px', 
                      fontWeight: 500, 
                      cursor: 'pointer', 
                      whiteSpace: 'nowrap',
                      transition: 'all 0.2s',
                    }}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </nav>

            {/* Intro */}
            <div style={{ maxWidth: '720px', marginBottom: '24px' }}>
              <p style={{ fontSize: '18px', lineHeight: 1.7 }}>
                An ice witch is closing out the year in BGMI. The Cryoveil Witch Gold Spin runs from 18 December 2026 to 26 January 2027, with a frost-themed Ultimate Set and an upgradable Groza skin. Here is what is in it, how Gold Spins work and how to plan your UC.
              </p>
            </div>

            {/* Intro Button - See all items only on desktop */}
            <div style={{ marginBottom: '32px' }}>
              <button onClick={() => scrollTo('items')} className="ghost-btn">See all items</button>
            </div>

            {/* Mobile Quick Facts Grid */}
            <div className="mobile-only" style={{ marginBottom: '32px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
                {[
                  ['Starts', '18 Dec, 5:30 AM'],
                  ['Ends', '26 Jan 2027'],
                  ['Main prize', 'Cryoveil Witch Set'],
                  ['Gun skin', 'Groza (Lv. 1)'],
                  ['Theme', 'Ice sorceress'],
                  ['Version', 'BGMI 4.7'],
                ].map(([label, value], i) => (
                  <div key={i} className="card" style={{ padding: '14px' }}>
                    <p className="text-muted" style={{ fontSize: '12px', marginBottom: '4px' }}>{label}</p>
                    <p style={{ fontWeight: 600, fontSize: '14px' }}>{value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* What is the set */}
            <section id="set" style={{ marginBottom: '48px' }}>
              <h2>What is the Cryoveil Witch Set?</h2>
              <div style={{ maxWidth: '720px' }}>
                <p style={{ marginBottom: '16px' }}>
                  Cryoveil Witch is an ice sorceress, and the headline prize of this Gold Spin. She has long silver-blue hair, pointed ears and a crown of ice crystals. Her deep blue gown flows out behind her, and her arm is made of glowing ice.
                </p>
                <p style={{ marginBottom: '16px' }}>
                  In the official PUBG Mobile reveal video, ice crystals form above her open hand, and she stands alone above a frozen lake.
                </p>
                <p style={{ marginBottom: '24px' }}>
                  It is the second Ultimate Set of the 4.7 season, after Greatwolf Fenrir. The theme fits: BGMI 4.7 is built around winter, with the Arctic Chronicles mode and a frozen Erangel.
                </p>
              </div>
              
              {/* Style notes strip */}
              <div style={{ display: 'grid', gap: '12px', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', marginBottom: '24px' }}>
                {[
                  ['Look', 'Ice sorceress'],
                  ['Colours', 'Silver, ice blue, deep blue'],
                  ['Signature detail', 'Crystal ice arm'],
                ].map(([label, value], i) => (
                  <div key={i} className="card" style={{ padding: '16px', textAlign: 'center' }}>
                    <p className="text-muted" style={{ fontSize: '12px', marginBottom: '4px' }}>{label}</p>
                    <p style={{ fontWeight: 600, fontSize: '14px' }}>{value}</p>
                  </div>
                ))}
              </div>

              <div className="card" style={{ padding: '20px', borderLeft: '4px solid #c2f800' }}>
                <p style={{ fontWeight: 600, marginBottom: '8px' }}>Does the set give you any powers?</p>
                <p className="text-muted">No. The outfit and skins change how you look, not how strong you are. You are spending for style and collection value.</p>
              </div>
            </section>

            {/* Items */}
            <section id="items" style={{ marginBottom: '48px' }}>
              <h2>Every item in the Cryoveil Witch Gold Spin</h2>
              
              {/* Large cards - stack on narrow screens */}
              <div style={{ display: 'grid', gap: '16px', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', marginBottom: '16px' }}>
                {items.filter(i => i.large).map((item, i) => (
                  <div key={i} className="card" style={{ padding: '24px' }}>
                    <h3 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '8px' }}>{item.name}</h3>
                    <p className="text-muted" style={{ fontSize: '14px' }}>{item.desc}</p>
                  </div>
                ))}
              </div>
              
              {/* Small cards - 2x2 grid */}
              <div style={{ display: 'grid', gap: '12px', gridTemplateColumns: 'repeat(2, 1fr)' }}>
                {items.filter(i => !i.large).map((item, i) => (
                  <div key={i} className="card" style={{ padding: '16px' }}>
                    <h3 style={{ fontSize: '15px', fontWeight: 600, marginBottom: '6px' }}>{item.name}</h3>
                    <p className="text-muted" style={{ fontSize: '13px' }}>{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Groza */}
            <section id="groza" style={{ marginBottom: '48px' }}>
              <h2>The Groza skin, and why it matters</h2>
              <div style={{ display: 'grid', gap: '20px', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', marginBottom: '20px' }}>
                <div className="card" style={{ padding: '24px' }}>
                  <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '12px', color: '#c2f800' }}>The skin</h3>
                  <p className="text-muted" style={{ fontSize: '15px' }}>
                    The Cryoveil Witch - Groza starts at Level 1 and can be upgraded in the game. It is the second upgradable Groza skin of the 4.7 season. The first is the Burning Godzilla - Groza from the Godzilla collaboration.
                  </p>
                </div>
                <div className="card" style={{ padding: '24px' }}>
                  <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '12px', color: '#c2f800' }}>The gun</h3>
                  <p className="text-muted" style={{ fontSize: '15px' }}>
                    The Groza is a powerful assault rifle that works best in close fights. It comes from airdrops, so you will use this skin in fewer matches than an M416 or AKM skin. Think about that before you spend.
                  </p>
                </div>
              </div>
              <div style={{ display: 'grid', gap: '12px', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', marginBottom: '20px' }}>
                {[
                  ['Ammo', '7.62mm'],
                  ['Magazine', '30 / 40 ext'],
                  ['Found in', 'Airdrops'],
                  ['Best range', 'Close'],
                ].map(([label, value], i) => (
                  <div key={i} className="card" style={{ padding: '14px', textAlign: 'center' }}>
                    <p className="text-muted" style={{ fontSize: '11px', marginBottom: '4px' }}>{label}</p>
                    <p style={{ fontWeight: 600, fontSize: '13px' }}>{value}</p>
                  </div>
                ))}
              </div>
              <div className="card" style={{ padding: '16px', background: '#1f2022', borderLeft: '4px solid #c2f800' }}>
                <p style={{ fontSize: '14px' }}>
                  <strong>Tip:</strong> Best attachments: Suppressor and Extended Quickdraw Magazine. The Groza does not take a grip.
                </p>
              </div>
            </section>

            {/* How it works */}
            <section id="how-it-works" style={{ marginBottom: '48px' }}>
              <h2>How a Gold Spin works</h2>
              <p style={{ maxWidth: '720px', marginBottom: '24px' }}>
                A Gold Spin is a premium lucky spin that runs for a limited time. You spend UC to draw, and each draw gives a random reward.
              </p>
              <div style={{ display: 'grid', gap: '12px', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', marginBottom: '20px' }}>
                {[
                  'Open the event in BGMI while it is live.',
                  'Check the prize pool, draw cost and rules on the event page.',
                  'Use UC to draw.',
                  'Claim your rewards and equip them from your inventory.',
                ].map((step, i) => (
                  <div key={i} className="card" style={{ padding: '16px', display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                    <span style={{ background: '#c2f800', color: '#141314', width: '28px', height: '28px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '14px', flexShrink: 0 }}>
                      {i + 1}
                    </span>
                    <p style={{ fontSize: '14px' }}>{step}</p>
                  </div>
                ))}
              </div>

              <div className="card" style={{ padding: '20px', marginBottom: '16px', borderLeft: '4px solid #6eb5ff' }}>
                <p style={{ fontWeight: 600, marginBottom: '8px', color: '#6eb5ff' }}>What is a Glacier Gem?</p>
                <p className="text-muted" style={{ fontSize: '14px' }}>
                  Glacier Gem is the redemption item for the Cryoveil Witch event. You exchange it for rewards in the event's redeem section. Before the spin, players could trade in Wolfborne Tablets from the Greatwolf Fenrir event for Glacier Gems. That pre-order trade-in ran from 11 December to 18 December 2026, 5:29 AM.
                </p>
              </div>

              <div className="card" style={{ padding: '14px', background: '#1f2022' }}>
                <p className="text-muted" style={{ fontSize: '13px' }}>
                  <strong style={{ color: '#f6f6f7' }}>Note:</strong> Rewards are based on luck. More draws do not guarantee a specific item unless the rules in the game say so.
                </p>
              </div>
            </section>

            {/* UC Plan */}
            <section id="uc-plan" style={{ marginBottom: '48px' }}>
              <h2>How to plan your UC</h2>
              <div style={{ display: 'grid', gap: '12px', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', marginBottom: '24px' }}>
                {[
                  { title: 'Know the cost', text: "BGMI's pre-order screen listed 10 draws at a regular price of 540 UC. Check the event page for the current price before you top up." },
                  { title: 'Set a limit', text: 'Decide how much UC you are happy to spend without getting the main set. Stop when you reach it.' },
                  { title: 'Top up what you need', text: 'Buy a pack that matches your limit, not the biggest one.' },
                ].map((card, i) => (
                  <div key={i} className="card" style={{ padding: '20px' }}>
                    <h3 style={{ fontSize: '15px', fontWeight: 600, marginBottom: '10px' }}>{card.title}</h3>
                    <p className="text-muted" style={{ fontSize: '14px' }}>{card.text}</p>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
                <a href="https://www.swag.gg/gift-cards/bgmi" className="lime-btn">Check UC packs on Swag</a>
                <a href="https://www.swag.gg/missions" className="text-link" style={{ fontSize: '14px' }}>Or play Swag Missions for a chance to win UC</a>
              </div>
            </section>

            {/* Compare */}
            <section id="compare" style={{ marginBottom: '48px' }}>
              <h2>Cryoveil Witch vs Greatwolf Fenrir</h2>
              <p className="text-muted" style={{ maxWidth: '720px', marginBottom: '24px' }}>
                Both are Ultimate Sets from the BGMI 4.7 season. Which one suits you?
              </p>
              <div className="card" style={{ padding: '16px', overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px', minWidth: '450px' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid #27282b' }}>
                      <th style={{ padding: '10px 12px', textAlign: 'left', fontWeight: 600 }}></th>
                      <th style={{ padding: '10px 12px', textAlign: 'left', fontWeight: 600 }}>Cryoveil Witch</th>
                      <th style={{ padding: '10px 12px', textAlign: 'left', fontWeight: 600 }}>Greatwolf Fenrir</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['Dates', '18 Dec – 26 Jan', '25 Nov – 31 Dec'],
                      ['Theme', 'Ice sorceress', 'Norse wolf warrior'],
                      ['Weapon', 'Groza', 'S12K'],
                      ['Type', 'Assault rifle', 'Shotgun'],
                      ['Glider', 'Ice squid', 'Two wolves'],
                      ['Pick if', 'Frost looks + ARs', 'Fierce looks + shotguns'],
                    ].map(([label, cw, gf], i) => (
                      <tr key={i} style={{ borderBottom: i < 5 ? '1px solid #27282b' : 'none' }}>
                        <td style={{ padding: '10px 12px', color: '#9a9b9e' }}>{label}</td>
                        <td style={{ padding: '10px 12px' }}>{cw}</td>
                        <td style={{ padding: '10px 12px' }}>{gf}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Timeline */}
            <section style={{ marginBottom: '48px' }}>
              <h2>Recent BGMI Gold Spins</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {timeline.map((t, i) => (
                  <div
                    key={i}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '14px',
                      padding: '10px 14px',
                      background: t.highlight ? '#1c1d1f' : 'transparent',
                      borderRadius: '10px',
                      borderLeft: t.highlight ? '4px solid #c2f800' : '4px solid #27282b',
                    }}
                  >
                    <span className="text-muted" style={{ fontSize: '12px', width: '90px', flexShrink: 0 }}>{t.month}</span>
                    <span style={{ fontWeight: t.highlight ? 600 : 400, fontSize: '14px' }}>
                      {t.name}
                      {t.note && <span className="text-muted">{t.note}</span>}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* FAQs */}
            <section id="faqs" style={{ marginBottom: '48px' }}>
              <h2>FAQs</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {faqs.map((faq, i) => (
                  <div key={i} className="card" style={{ overflow: 'hidden' }}>
                    <button
                      onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                      style={{
                        width: '100%',
                        padding: '16px 20px',
                        background: 'transparent',
                        border: 'none',
                        color: '#f6f6f7',
                        textAlign: 'left',
                        cursor: 'pointer',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        fontSize: '14px',
                        fontWeight: 500,
                      }}
                    >
                      {faq.q}
                      <span style={{ fontSize: '18px', marginLeft: '12px' }}>{openFaq === i ? '−' : '+'}</span>
                    </button>
                    {openFaq === i && (
                      <div style={{ padding: '0 20px 16px' }}>
                        <p className="text-muted" style={{ fontSize: '14px' }}>{faq.a}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* More from BGMI */}
            <section style={{ marginBottom: '32px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '12px' }}>
                <h2 style={{ marginBottom: 0 }}>More from BGMI this winter</h2>
                <a href="https://bgmi-events.apps.grok.bot/" className="text-link" style={{ fontSize: '14px' }}>View News and Events →</a>
              </div>
              <div style={{ display: 'grid', gap: '12px', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
                {[
                  { name: 'Samay Raina in BGMI', href: 'https://bgmi-events.apps.grok.bot/#samay-raina' },
                  { name: 'Godzilla returns', href: 'https://bgmi-events.apps.grok.bot/#godzilla' },
                  { name: 'Greatwolf Fenrir', href: 'https://bgmi-events.apps.grok.bot/#greatwolf-fenrir' },
                ].map((card, i) => (
                  <a key={i} href={card.href} className="card" style={{ padding: '20px', display: 'block' }}>
                    <h3 style={{ fontSize: '15px', fontWeight: 600, marginBottom: '6px' }}>{card.name}</h3>
                    <span className="text-link" style={{ fontSize: '13px' }}>View →</span>
                  </a>
                ))}
              </div>
            </section>
          </div>

          {/* Right Column - Side Panel (Desktop only) */}
          <aside className="side-panel desktop-only">
            <div className="card" style={{ padding: '24px' }}>
              <p className="text-muted" style={{ fontSize: '12px', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                Cryoveil Witch Gold Spin
              </p>
              
              {/* Status */}
              {status === 'upcoming' && (
                <div style={{ marginBottom: '20px' }}>
                  <p className="text-muted" style={{ fontSize: '13px', marginBottom: '8px' }}>Starts in</p>
                  <p style={{ fontSize: '32px', fontWeight: 700, color: '#c2f800', lineHeight: 1 }}>{countdownStr}</p>
                </div>
              )}
              {status === 'live' && (
                <div style={{ marginBottom: '20px' }}>
                  <p style={{ fontSize: '24px', fontWeight: 700, color: '#c2f800', marginBottom: '4px' }}>Live now</p>
                  <p className="text-muted" style={{ fontSize: '13px' }}>Ends 26 January 2027</p>
                </div>
              )}
              {status === 'ended' && (
                <div style={{ marginBottom: '20px' }}>
                  <p style={{ fontSize: '24px', fontWeight: 700, marginBottom: '4px' }}>Ended</p>
                </div>
              )}

              {/* Quick facts */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '20px' }}>
                {[
                  ['📅 Starts', '18 Dec, 5:30 AM'],
                  ['🏁 Ends', '26 Jan 2027'],
                  ['👗 Main prize', 'Cryoveil Witch Set'],
                  ['🔫 Gun skin', 'Groza (Lv. 1)'],
                ].map(([label, value], i) => (
                  <div key={i} style={{ padding: '10px 0', borderBottom: '1px solid #27282b' }}>
                    <p className="text-muted" style={{ fontSize: '11px', marginBottom: '2px' }}>{label}</p>
                    <p style={{ fontSize: '13px', fontWeight: 500 }}>{value}</p>
                  </div>
                ))}
              </div>

              {/* CTA */}
              {status !== 'ended' && (
                <a href="https://www.swag.gg/gift-cards/bgmi" className="lime-btn" style={{ width: '100%', marginBottom: '12px' }}>
                  {ctaText}
                </a>
              )}
              <a href="https://www.swag.gg/missions" className="text-link" style={{ fontSize: '13px', display: 'block', textAlign: 'center' }}>
                Win UC on Swag Missions
              </a>
            </div>
          </aside>
        </div>
      </main>

      {/* Mobile Bottom Bar */}
      <div 
        className="mobile-only"
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          background: '#1c1d1f',
          borderTop: '1px solid #27282b',
          padding: '12px 16px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          zIndex: 1000,
          transform: scrolledPastBanner ? 'translateY(0)' : 'translateY(100%)',
          transition: 'transform 0.3s ease',
        }}
      >
        <div>
          {status === 'upcoming' && (
            <>
              <p className="text-muted" style={{ fontSize: '11px' }}>Starts in</p>
              <p style={{ fontSize: '16px', fontWeight: 700, color: '#c2f800' }}>{shortCountdown}</p>
            </>
          )}
          {status === 'live' && (
            <p style={{ fontSize: '16px', fontWeight: 700, color: '#c2f800' }}>Live now</p>
          )}
          {status === 'ended' && (
            <p style={{ fontSize: '16px', fontWeight: 600 }}>Ended</p>
          )}
        </div>
        {status !== 'ended' && (
          <a href="https://www.swag.gg/gift-cards/bgmi" className="lime-btn" style={{ padding: '10px 20px', fontSize: '14px' }}>
            {ctaText}
          </a>
        )}
      </div>
    </div>
  )
}
