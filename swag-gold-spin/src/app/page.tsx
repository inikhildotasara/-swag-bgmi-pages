'use client'

import { useState, useEffect } from 'react'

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
    const handleScroll = () => setScrolled(window.scrollY > 300)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
  return scrolled
}

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false)
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 1024)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])
  return isMobile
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
  const isMobile = useIsMobile()
  const [openFaq, setOpenFaq] = useState(0)
  const [activeSection, setActiveSection] = useState('')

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
    <>
      <style jsx global>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; scroll-padding-top: 80px; }
        body { 
          background: #141314; 
          color: #f6f6f7; 
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; 
          font-size: 16px; 
          line-height: 1.6; 
          overflow-x: hidden;
        }
        a { color: inherit; text-decoration: none; }
        img { max-width: 100%; height: auto; }
      `}</style>

      <div style={{ minHeight: '100vh', overflowX: 'hidden' }}>
        {/* Header */}
        <header style={{ borderBottom: '1px solid #27282b', background: '#141314' }}>
          <div style={{ maxWidth: 1100, margin: '0 auto', padding: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <a href="https://www.swag.gg">
              <img src="/swag-logo.png" alt="Swag" style={{ height: 28 }} />
            </a>
            <a href="https://www.swag.gg" style={{ background: '#c2f800', color: '#141314', padding: '10px 20px', borderRadius: 999, fontWeight: 600, fontSize: 14 }}>
              Get Started
            </a>
          </div>
        </header>

        <main style={{ maxWidth: 1100, margin: '0 auto', padding: '24px 16px 100px' }}>
          {/* Breadcrumb */}
          <nav style={{ marginBottom: 16, fontSize: 14, color: '#9a9b9e' }}>
            <a href="https://www.swag.gg">Home</a>
            <span style={{ margin: '0 8px' }}>/</span>
            <a href="https://bgmi-events.apps.grok.bot/">News and Events</a>
            <span style={{ margin: '0 8px' }}>/</span>
            <span style={{ color: '#f6f6f7' }}>Cryoveil Witch Gold Spin</span>
          </nav>

          {/* H1 */}
          <h1 style={{ fontSize: isMobile ? 24 : 32, fontWeight: 700, lineHeight: 1.3, marginBottom: 12 }}>
            BGMI Cryoveil Witch Gold Spin: Date, Items, Groza Skin and UC Guide
          </h1>

          {/* Updated line + Status */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24, flexWrap: 'wrap' }}>
            <span style={{ fontSize: 14, color: '#9a9b9e' }}>Updated 18 December 2026</span>
            {status === 'upcoming' && (
              <span style={{ background: '#27282b', padding: '6px 14px', borderRadius: 999, fontSize: 13, fontWeight: 600 }}>
                Starts 18 December
              </span>
            )}
            {status === 'live' && (
              <span style={{ background: '#c2f800', color: '#141314', padding: '6px 14px', borderRadius: 999, fontSize: 13, fontWeight: 600 }}>
                Live now
              </span>
            )}
            {status === 'ended' && (
              <span style={{ background: '#27282b', padding: '6px 14px', borderRadius: 999, fontSize: 13, fontWeight: 600 }}>
                Ended
              </span>
            )}
          </div>

          {/* Banner */}
          <div style={{ 
            borderRadius: 20, 
            overflow: 'hidden', 
            marginBottom: 24,
            background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
            padding: isMobile ? 12 : 20,
          }}>
            <picture>
              <source media="(max-width: 767px)" srcSet="/cryoveil-witch-square.png" />
              <img
                src="/cryoveil-witch-wide.png"
                alt="Cryoveil Witch Ultimate Set - ice sorceress with silver-blue hair, ice crown, and flowing blue gown for BGMI Gold Spin"
                style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 12 }}
              />
            </picture>
          </div>

          {/* Two Column Layout */}
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 300px', gap: isMobile ? 0 : 32 }}>
            {/* Left Column */}
            <div>
              {/* Sticky Section Nav */}
              <nav style={{ 
                position: 'sticky', 
                top: 0, 
                background: '#141314', 
                zIndex: 100, 
                padding: '12px 0', 
                marginBottom: 24, 
                borderBottom: '1px solid #27282b',
                marginLeft: -16,
                marginRight: -16,
                paddingLeft: 16,
                paddingRight: 16,
              }}>
                <div style={{ display: 'flex', gap: 8, overflowX: 'auto', WebkitOverflowScrolling: 'touch', scrollbarWidth: 'none' }}>
                  {sections.map(s => (
                    <button
                      key={s.id}
                      onClick={() => scrollTo(s.id)}
                      style={{ 
                        background: activeSection === s.id ? '#c2f800' : '#1c1d1f', 
                        border: 'none', 
                        color: activeSection === s.id ? '#141314' : '#f6f6f7', 
                        padding: '8px 14px', 
                        borderRadius: 999, 
                        fontSize: 13, 
                        fontWeight: 500, 
                        cursor: 'pointer', 
                        whiteSpace: 'nowrap',
                        flexShrink: 0,
                      }}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </nav>

              {/* Intro */}
              <p style={{ fontSize: isMobile ? 16 : 18, lineHeight: 1.7, marginBottom: 24, maxWidth: 720 }}>
                An ice witch is closing out the year in BGMI. The Cryoveil Witch Gold Spin runs from 18 December 2026 to 26 January 2027, with a frost-themed Ultimate Set and an upgradable Groza skin. Here is what is in it, how Gold Spins work and how to plan your UC.
              </p>

              {/* Intro Buttons */}
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 32 }}>
                <button onClick={() => scrollTo('items')} style={{ background: '#27282b', color: '#f6f6f7', padding: '12px 24px', borderRadius: 999, fontWeight: 600, fontSize: 14, border: '1px solid #3a3b3e', cursor: 'pointer' }}>
                  See all items
                </button>
                {!isMobile && status !== 'ended' && (
                  <a href="https://www.swag.gg/gift-cards/bgmi" style={{ background: '#c2f800', color: '#141314', padding: '12px 24px', borderRadius: 999, fontWeight: 600, fontSize: 14 }}>
                    {ctaText}
                  </a>
                )}
              </div>

              {/* Mobile Quick Facts */}
              {isMobile && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10, marginBottom: 32 }}>
                  {[
                    ['Starts', '18 Dec, 5:30 AM'],
                    ['Ends', '26 Jan 2027'],
                    ['Main prize', 'Cryoveil Witch Set'],
                    ['Gun skin', 'Groza (Lv. 1)'],
                  ].map(([label, value], i) => (
                    <div key={i} style={{ background: '#1c1d1f', borderRadius: 12, padding: 14 }}>
                      <p style={{ fontSize: 11, color: '#9a9b9e', marginBottom: 4 }}>{label}</p>
                      <p style={{ fontSize: 13, fontWeight: 600 }}>{value}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* What is the set */}
              <section id="set" style={{ marginBottom: 48 }}>
                <h2 style={{ fontSize: isMobile ? 20 : 24, fontWeight: 700, marginBottom: 16 }}>What is the Cryoveil Witch Set?</h2>
                <div style={{ maxWidth: 720 }}>
                  <p style={{ marginBottom: 16 }}>
                    Cryoveil Witch is an ice sorceress, and the headline prize of this Gold Spin. She has long silver-blue hair, pointed ears and a crown of ice crystals. Her deep blue gown flows out behind her, and her arm is made of glowing ice.
                  </p>
                  <p style={{ marginBottom: 16 }}>
                    In the official PUBG Mobile reveal video, ice crystals form above her open hand, and she stands alone above a frozen lake.
                  </p>
                  <p style={{ marginBottom: 20 }}>
                    It is the second Ultimate Set of the 4.7 season, after Greatwolf Fenrir. The theme fits: BGMI 4.7 is built around winter, with the Arctic Chronicles mode and a frozen Erangel.
                  </p>
                </div>
                
                {/* Style notes */}
                <div style={{ display: 'grid', gap: 10, gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)', marginBottom: 20 }}>
                  {[
                    ['Look', 'Ice sorceress'],
                    ['Colours', 'Silver, ice blue, deep blue'],
                    ['Signature', 'Crystal ice arm'],
                  ].map(([label, value], i) => (
                    <div key={i} style={{ background: '#1c1d1f', borderRadius: 12, padding: 14, textAlign: 'center' }}>
                      <p style={{ fontSize: 11, color: '#9a9b9e', marginBottom: 4 }}>{label}</p>
                      <p style={{ fontSize: 13, fontWeight: 600 }}>{value}</p>
                    </div>
                  ))}
                </div>

                <div style={{ background: '#1c1d1f', borderRadius: 12, padding: 16, borderLeft: '4px solid #c2f800' }}>
                  <p style={{ fontWeight: 600, marginBottom: 8 }}>Does the set give you any powers?</p>
                  <p style={{ color: '#9a9b9e', fontSize: 14 }}>No. The outfit and skins change how you look, not how strong you are. You are spending for style and collection value.</p>
                </div>
              </section>

              {/* Items */}
              <section id="items" style={{ marginBottom: 48 }}>
                <h2 style={{ fontSize: isMobile ? 20 : 24, fontWeight: 700, marginBottom: 16 }}>Every item in the Cryoveil Witch Gold Spin</h2>
                
                {/* Large cards */}
                <div style={{ display: 'grid', gap: 12, gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)', marginBottom: 12 }}>
                  {items.filter(i => i.large).map((item, i) => (
                    <div key={i} style={{ background: '#1c1d1f', borderRadius: 16, padding: 20 }}>
                      <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>{item.name}</h3>
                      <p style={{ color: '#9a9b9e', fontSize: 14 }}>{item.desc}</p>
                    </div>
                  ))}
                </div>
                
                {/* Small cards */}
                <div style={{ display: 'grid', gap: 10, gridTemplateColumns: 'repeat(2, 1fr)' }}>
                  {items.filter(i => !i.large).map((item, i) => (
                    <div key={i} style={{ background: '#1c1d1f', borderRadius: 12, padding: 14 }}>
                      <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 6 }}>{item.name}</h3>
                      <p style={{ color: '#9a9b9e', fontSize: 13 }}>{item.desc}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Groza */}
              <section id="groza" style={{ marginBottom: 48 }}>
                <h2 style={{ fontSize: isMobile ? 20 : 24, fontWeight: 700, marginBottom: 16 }}>The Groza skin, and why it matters</h2>
                <div style={{ display: 'grid', gap: 12, gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)', marginBottom: 16 }}>
                  <div style={{ background: '#1c1d1f', borderRadius: 16, padding: 20 }}>
                    <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 10, color: '#c2f800' }}>The skin</h3>
                    <p style={{ color: '#9a9b9e', fontSize: 14 }}>
                      The Cryoveil Witch - Groza starts at Level 1 and can be upgraded in the game. It is the second upgradable Groza skin of the 4.7 season. The first is the Burning Godzilla - Groza from the Godzilla collaboration.
                    </p>
                  </div>
                  <div style={{ background: '#1c1d1f', borderRadius: 16, padding: 20 }}>
                    <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 10, color: '#c2f800' }}>The gun</h3>
                    <p style={{ color: '#9a9b9e', fontSize: 14 }}>
                      The Groza is a powerful assault rifle that works best in close fights. It comes from airdrops, so you will use this skin in fewer matches than an M416 or AKM skin. Think about that before you spend.
                    </p>
                  </div>
                </div>
                <div style={{ display: 'grid', gap: 8, gridTemplateColumns: 'repeat(4, 1fr)', marginBottom: 16 }}>
                  {[
                    ['Ammo', '7.62mm'],
                    ['Mag', '30/40'],
                    ['Source', 'Airdrop'],
                    ['Range', 'Close'],
                  ].map(([label, value], i) => (
                    <div key={i} style={{ background: '#1c1d1f', borderRadius: 10, padding: 12, textAlign: 'center' }}>
                      <p style={{ fontSize: 10, color: '#9a9b9e', marginBottom: 2 }}>{label}</p>
                      <p style={{ fontSize: 12, fontWeight: 600 }}>{value}</p>
                    </div>
                  ))}
                </div>
                <div style={{ background: '#1f2022', borderRadius: 12, padding: 14, borderLeft: '4px solid #c2f800' }}>
                  <p style={{ fontSize: 13 }}>
                    <strong>Tip:</strong> Best attachments: Suppressor and Extended Quickdraw Magazine. The Groza does not take a grip.
                  </p>
                </div>
              </section>

              {/* How it works */}
              <section id="how-it-works" style={{ marginBottom: 48 }}>
                <h2 style={{ fontSize: isMobile ? 20 : 24, fontWeight: 700, marginBottom: 16 }}>How a Gold Spin works</h2>
                <p style={{ maxWidth: 720, marginBottom: 20 }}>
                  A Gold Spin is a premium lucky spin that runs for a limited time. You spend UC to draw, and each draw gives a random reward.
                </p>
                <div style={{ display: 'grid', gap: 10, gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)', marginBottom: 16 }}>
                  {[
                    'Open the event in BGMI while it is live.',
                    'Check the prize pool, draw cost and rules on the event page.',
                    'Use UC to draw.',
                    'Claim your rewards and equip them from your inventory.',
                  ].map((step, i) => (
                    <div key={i} style={{ background: '#1c1d1f', borderRadius: 12, padding: 14, display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                      <span style={{ background: '#c2f800', color: '#141314', width: 26, height: 26, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 13, flexShrink: 0 }}>
                        {i + 1}
                      </span>
                      <p style={{ fontSize: 14 }}>{step}</p>
                    </div>
                  ))}
                </div>

                <div style={{ background: '#1c1d1f', borderRadius: 12, padding: 16, marginBottom: 12, borderLeft: '4px solid #6eb5ff' }}>
                  <p style={{ fontWeight: 600, marginBottom: 8, color: '#6eb5ff', fontSize: 14 }}>What is a Glacier Gem?</p>
                  <p style={{ color: '#9a9b9e', fontSize: 13 }}>
                    Glacier Gem is the redemption item for the Cryoveil Witch event. You exchange it for rewards in the event's redeem section. Before the spin, players could trade in Wolfborne Tablets from the Greatwolf Fenrir event for Glacier Gems.
                  </p>
                </div>

                <div style={{ background: '#1f2022', borderRadius: 12, padding: 12 }}>
                  <p style={{ color: '#9a9b9e', fontSize: 13 }}>
                    <strong style={{ color: '#f6f6f7' }}>Note:</strong> Rewards are based on luck. More draws do not guarantee a specific item unless the rules in the game say so.
                  </p>
                </div>
              </section>

              {/* UC Plan */}
              <section id="uc-plan" style={{ marginBottom: 48 }}>
                <h2 style={{ fontSize: isMobile ? 20 : 24, fontWeight: 700, marginBottom: 16 }}>How to plan your UC</h2>
                <div style={{ display: 'grid', gap: 10, gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)', marginBottom: 20 }}>
                  {[
                    { title: 'Know the cost', text: "BGMI's pre-order screen listed 10 draws at a regular price of 540 UC. Check the event page for the current price before you top up." },
                    { title: 'Set a limit', text: 'Decide how much UC you are happy to spend without getting the main set. Stop when you reach it.' },
                    { title: 'Top up what you need', text: 'Buy a pack that matches your limit, not the biggest one.' },
                  ].map((card, i) => (
                    <div key={i} style={{ background: '#1c1d1f', borderRadius: 12, padding: 16 }}>
                      <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 8 }}>{card.title}</h3>
                      <p style={{ color: '#9a9b9e', fontSize: 13 }}>{card.text}</p>
                    </div>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
                  <a href="https://www.swag.gg/gift-cards/bgmi" style={{ background: '#c2f800', color: '#141314', padding: '12px 24px', borderRadius: 999, fontWeight: 600, fontSize: 14 }}>Check UC packs on Swag</a>
                  <a href="https://www.swag.gg/missions" style={{ color: '#c2f800', fontSize: 14 }}>Or play Swag Missions for a chance to win UC</a>
                </div>
              </section>

              {/* Compare */}
              <section id="compare" style={{ marginBottom: 48 }}>
                <h2 style={{ fontSize: isMobile ? 20 : 24, fontWeight: 700, marginBottom: 16 }}>Cryoveil Witch vs Greatwolf Fenrir</h2>
                <p style={{ color: '#9a9b9e', maxWidth: 720, marginBottom: 20 }}>
                  Both are Ultimate Sets from the BGMI 4.7 season. Which one suits you?
                </p>
                <div style={{ background: '#1c1d1f', borderRadius: 12, padding: 16, overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, minWidth: 400 }}>
                    <thead>
                      <tr style={{ borderBottom: '1px solid #27282b' }}>
                        <th style={{ padding: '10px 8px', textAlign: 'left', fontWeight: 600 }}></th>
                        <th style={{ padding: '10px 8px', textAlign: 'left', fontWeight: 600 }}>Cryoveil</th>
                        <th style={{ padding: '10px 8px', textAlign: 'left', fontWeight: 600 }}>Fenrir</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        ['Dates', '18 Dec – 26 Jan', '25 Nov – 31 Dec'],
                        ['Theme', 'Ice sorceress', 'Norse wolf'],
                        ['Weapon', 'Groza', 'S12K'],
                        ['Type', 'AR', 'Shotgun'],
                        ['Glider', 'Ice squid', 'Two wolves'],
                      ].map(([label, cw, gf], i) => (
                        <tr key={i} style={{ borderBottom: i < 4 ? '1px solid #27282b' : 'none' }}>
                          <td style={{ padding: '10px 8px', color: '#9a9b9e' }}>{label}</td>
                          <td style={{ padding: '10px 8px' }}>{cw}</td>
                          <td style={{ padding: '10px 8px' }}>{gf}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Timeline */}
              <section style={{ marginBottom: 48 }}>
                <h2 style={{ fontSize: isMobile ? 20 : 24, fontWeight: 700, marginBottom: 16 }}>Recent BGMI Gold Spins</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {timeline.map((t, i) => (
                    <div
                      key={i}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 12,
                        padding: '10px 12px',
                        background: t.highlight ? '#1c1d1f' : 'transparent',
                        borderRadius: 10,
                        borderLeft: t.highlight ? '4px solid #c2f800' : '4px solid #27282b',
                      }}
                    >
                      <span style={{ fontSize: 12, color: '#9a9b9e', width: 80, flexShrink: 0 }}>{t.month}</span>
                      <span style={{ fontWeight: t.highlight ? 600 : 400, fontSize: 14 }}>
                        {t.name}
                        {t.note && <span style={{ color: '#9a9b9e' }}>{t.note}</span>}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              {/* FAQs */}
              <section id="faqs" style={{ marginBottom: 48 }}>
                <h2 style={{ fontSize: isMobile ? 20 : 24, fontWeight: 700, marginBottom: 16 }}>FAQs</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {faqs.map((faq, i) => (
                    <div key={i} style={{ background: '#1c1d1f', borderRadius: 12, overflow: 'hidden' }}>
                      <button
                        onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                        style={{
                          width: '100%',
                          padding: '14px 16px',
                          background: 'transparent',
                          border: 'none',
                          color: '#f6f6f7',
                          textAlign: 'left',
                          cursor: 'pointer',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          fontSize: 14,
                          fontWeight: 500,
                        }}
                      >
                        <span style={{ paddingRight: 12 }}>{faq.q}</span>
                        <span style={{ fontSize: 18, flexShrink: 0 }}>{openFaq === i ? '−' : '+'}</span>
                      </button>
                      {openFaq === i && (
                        <div style={{ padding: '0 16px 14px' }}>
                          <p style={{ color: '#9a9b9e', fontSize: 14 }}>{faq.a}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </section>

              {/* More from BGMI */}
              <section>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexWrap: 'wrap', gap: 12 }}>
                  <h2 style={{ fontSize: isMobile ? 20 : 24, fontWeight: 700, marginBottom: 0 }}>More from BGMI this winter</h2>
                  <a href="https://bgmi-events.apps.grok.bot/" style={{ color: '#c2f800', fontSize: 14 }}>View News and Events →</a>
                </div>
                <div style={{ display: 'grid', gap: 12, gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)' }}>
                  {[
                    { name: 'Samay Raina in BGMI', href: 'https://bgmi-events.apps.grok.bot/#samay-raina' },
                    { name: 'Godzilla returns', href: 'https://bgmi-events.apps.grok.bot/#godzilla' },
                    { name: 'Greatwolf Fenrir', href: 'https://bgmi-events.apps.grok.bot/#greatwolf-fenrir' },
                  ].map((card, i) => (
                    <a key={i} href={card.href} style={{ background: '#1c1d1f', borderRadius: 12, padding: 16, display: 'block' }}>
                      <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 6 }}>{card.name}</h3>
                      <span style={{ color: '#c2f800', fontSize: 13 }}>View →</span>
                    </a>
                  ))}
                </div>
              </section>
            </div>

            {/* Right Column - Side Panel (Desktop only) */}
            {!isMobile && (
              <aside style={{ position: 'sticky', top: 100, height: 'fit-content' }}>
                <div style={{ background: '#1c1d1f', borderRadius: 16, padding: 20 }}>
                  <p style={{ fontSize: 11, color: '#9a9b9e', marginBottom: 16, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                    Cryoveil Witch Gold Spin
                  </p>
                  
                  {/* Status */}
                  {status === 'upcoming' && (
                    <div style={{ marginBottom: 20 }}>
                      <p style={{ fontSize: 13, color: '#9a9b9e', marginBottom: 6 }}>Starts in</p>
                      <p style={{ fontSize: 28, fontWeight: 700, color: '#c2f800', lineHeight: 1 }}>{countdownStr}</p>
                    </div>
                  )}
                  {status === 'live' && (
                    <div style={{ marginBottom: 20 }}>
                      <p style={{ fontSize: 22, fontWeight: 700, color: '#c2f800', marginBottom: 4 }}>Live now</p>
                      <p style={{ fontSize: 13, color: '#9a9b9e' }}>Ends 26 January 2027</p>
                    </div>
                  )}
                  {status === 'ended' && (
                    <div style={{ marginBottom: 20 }}>
                      <p style={{ fontSize: 22, fontWeight: 700 }}>Ended</p>
                    </div>
                  )}

                  {/* Quick facts */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 20 }}>
                    {[
                      ['📅 Starts', '18 Dec, 5:30 AM'],
                      ['🏁 Ends', '26 Jan 2027'],
                      ['👗 Main prize', 'Cryoveil Witch'],
                      ['🔫 Gun skin', 'Groza (Lv. 1)'],
                    ].map(([label, value], i) => (
                      <div key={i} style={{ padding: '8px 0', borderBottom: '1px solid #27282b' }}>
                        <p style={{ fontSize: 10, color: '#9a9b9e', marginBottom: 2 }}>{label}</p>
                        <p style={{ fontSize: 12, fontWeight: 500 }}>{value}</p>
                      </div>
                    ))}
                  </div>

                  {/* CTA */}
                  {status !== 'ended' && (
                    <a href="https://www.swag.gg/gift-cards/bgmi" style={{ display: 'block', background: '#c2f800', color: '#141314', padding: '14px 20px', borderRadius: 999, fontWeight: 600, fontSize: 14, textAlign: 'center', marginBottom: 12 }}>
                      {ctaText}
                    </a>
                  )}
                  <a href="https://www.swag.gg/missions" style={{ display: 'block', color: '#c2f800', fontSize: 13, textAlign: 'center' }}>
                    Win UC on Swag Missions
                  </a>
                </div>
              </aside>
            )}
          </div>
        </main>

        {/* Mobile Bottom Bar */}
        {isMobile && scrolledPastBanner && (
          <div 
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
            }}
          >
            <div>
              {status === 'upcoming' && (
                <>
                  <p style={{ fontSize: 11, color: '#9a9b9e' }}>Starts in</p>
                  <p style={{ fontSize: 15, fontWeight: 700, color: '#c2f800' }}>{shortCountdown}</p>
                </>
              )}
              {status === 'live' && (
                <p style={{ fontSize: 15, fontWeight: 700, color: '#c2f800' }}>Live now</p>
              )}
              {status === 'ended' && (
                <p style={{ fontSize: 15, fontWeight: 600 }}>Ended</p>
              )}
            </div>
            {status !== 'ended' && (
              <a href="https://www.swag.gg/gift-cards/bgmi" style={{ background: '#c2f800', color: '#141314', padding: '10px 20px', borderRadius: 999, fontWeight: 600, fontSize: 14 }}>
                {ctaText}
              </a>
            )}
          </div>
        )}
      </div>
    </>
  )
}
