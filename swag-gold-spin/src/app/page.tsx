'use client'

import { useState, useEffect } from 'react'

const EVENT_START = new Date('2026-12-18T00:00:00Z') // 5:30 AM IST = midnight UTC
const EVENT_END = new Date('2027-01-26T23:59:59Z')

function useEventStatus() {
  const [status, setStatus] = useState<'upcoming' | 'live' | 'ended'>('upcoming')
  const [countdown, setCountdown] = useState('')

  useEffect(() => {
    const updateStatus = () => {
      const now = new Date()
      if (now < EVENT_START) {
        setStatus('upcoming')
        const diff = EVENT_START.getTime() - now.getTime()
        const days = Math.floor(diff / (1000 * 60 * 60 * 24))
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
        const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
        setCountdown(`${days}d ${hours}h ${mins}m`)
      } else if (now <= EVENT_END) {
        setStatus('live')
        setCountdown('')
      } else {
        setStatus('ended')
        setCountdown('')
      }
    }
    updateStatus()
    const interval = setInterval(updateStatus, 60000)
    return () => clearInterval(interval)
  }, [])

  return { status, countdown }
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
  { month: 'June 2026', name: 'Aberrant Aphrodite', note: 'with an M16A4 skin' },
  { month: 'July 2026', name: 'Naruto' },
  { month: 'August 2026', name: 'Phantasia Siren' },
  { month: 'September 2026', name: 'Platinum Soulmeister, Cosmic Inquisitor and Spectral Swan' },
  { month: 'October 2026', name: 'Sanguine Sonata and Crimson Nemesis' },
  { month: 'November 2026', name: 'Greatwolf Fenrir', note: 'with an S12K skin' },
  { month: 'December 2026', name: 'Cryoveil Witch', note: 'with a Groza skin', highlight: true },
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
  const [openFaq, setOpenFaq] = useState(0)

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="page">
      <style jsx global>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; scroll-padding-top: 80px; }
        body { background: #141314; color: #f6f6f7; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 16px; line-height: 1.6; }
        a { color: inherit; text-decoration: none; }
        .page { min-height: 100vh; }
        .container { max-width: 1100px; margin: 0 auto; padding: 0 20px; }
        .text-col { max-width: 720px; }
        .card { background: #1c1d1f; border-radius: 16px; }
        .lime-btn { background: #c2f800; color: #141314; padding: 14px 28px; border-radius: 999px; font-weight: 600; font-size: 15px; display: inline-block; border: none; cursor: pointer; }
        .lime-btn:hover { background: #d4ff33; }
        .ghost-btn { background: #27282b; color: #f6f6f7; padding: 14px 28px; border-radius: 999px; font-weight: 600; font-size: 15px; display: inline-block; border: 1px solid #3a3b3e; }
        .ghost-btn:hover { background: #2f3033; }
        .text-link { color: #c2f800; }
        .text-link:hover { text-decoration: underline; }
        .text-muted { color: #9a9b9e; }
        h2 { font-size: 24px; font-weight: 700; margin-bottom: 20px; }
        @media (max-width: 768px) {
          body { font-size: 16px; }
          h2 { font-size: 20px; }
          .container { padding: 0 16px; }
        }
      `}</style>

      {/* Header */}
      <header style={{ borderBottom: '1px solid #27282b' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 20px' }}>
          <a href="https://www.swag.gg" style={{ fontWeight: 700, fontSize: '24px' }}>Swag</a>
          <a href="https://www.swag.gg" className="lime-btn" style={{ padding: '10px 20px', fontSize: '14px' }}>Get Started</a>
        </div>
      </header>

      <main className="container" style={{ paddingTop: '24px', paddingBottom: '60px' }}>
        {/* Breadcrumb */}
        <nav style={{ marginBottom: '20px', fontSize: '14px' }} className="text-muted">
          <a href="https://www.swag.gg">Home</a>
          <span style={{ margin: '0 8px' }}>/</span>
          <a href="https://bgmi-events.apps.grok.bot/">News and Events</a>
          <span style={{ margin: '0 8px' }}>/</span>
          <span style={{ color: '#f6f6f7' }}>Cryoveil Witch Gold Spin</span>
        </nav>

        {/* H1 */}
        <h1 style={{ fontSize: '32px', fontWeight: 700, lineHeight: 1.3, marginBottom: '8px', maxWidth: '720px' }}>
          BGMI Cryoveil Witch Gold Spin: Date, Items, Groza Skin and UC Guide
        </h1>
        <p className="text-muted" style={{ marginBottom: '24px', fontSize: '14px' }}>Updated 18 December 2026</p>

        {/* Status Badge */}
        <div style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
          {status === 'upcoming' && (
            <>
              <span style={{ background: '#27282b', padding: '8px 16px', borderRadius: '999px', fontSize: '14px', fontWeight: 600 }}>
                Starts 18 December
              </span>
              <span style={{ background: '#c2f800', color: '#141314', padding: '8px 16px', borderRadius: '999px', fontSize: '14px', fontWeight: 700 }}>
                {countdown}
              </span>
            </>
          )}
          {status === 'live' && (
            <>
              <span style={{ background: '#c2f800', color: '#141314', padding: '8px 16px', borderRadius: '999px', fontSize: '14px', fontWeight: 600 }}>
                Live now
              </span>
              <span className="text-muted" style={{ fontSize: '14px' }}>Ends 26 January 2027</span>
            </>
          )}
          {status === 'ended' && (
            <span style={{ background: '#27282b', padding: '8px 16px', borderRadius: '999px', fontSize: '14px', fontWeight: 600 }}>
              Ended
            </span>
          )}
        </div>

        {/* Banner */}
        <div style={{ borderRadius: '24px', overflow: 'hidden', marginBottom: '24px', background: '#1a1a2e' }}>
          <img
            src="/cryoveil-witch-wide.png"
            alt="Cryoveil Witch Ultimate Set banner showing the ice sorceress with silver-blue hair and flowing blue gown for BGMI Gold Spin"
            style={{ width: '100%', height: 'auto', display: 'block' }}
          />
        </div>

        {/* Intro */}
        <div className="text-col" style={{ marginBottom: '24px' }}>
          <p style={{ fontSize: '18px', lineHeight: 1.7 }}>
            An ice witch is closing out the year in BGMI. The Cryoveil Witch Gold Spin runs from 18 December 2026 to 26 January 2027, with a frost-themed Ultimate Set and an upgradable Groza skin. Here is what is in it, how Gold Spins work and how to plan your UC.
          </p>
        </div>

        {/* Intro Buttons */}
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '32px' }}>
          <button onClick={() => scrollTo('items')} className="ghost-btn">See all items</button>
          {status !== 'ended' && (
            <a href="https://www.swag.gg/gift-cards/bgmi" className="lime-btn">Get UC ready</a>
          )}
        </div>

        {/* Sticky Nav */}
        <nav style={{ position: 'sticky', top: 0, background: '#141314', zIndex: 100, padding: '12px 0', marginBottom: '32px', borderBottom: '1px solid #27282b' }}>
          <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px' }}>
            {sections.map(s => (
              <button
                key={s.id}
                onClick={() => scrollTo(s.id)}
                style={{ background: '#1c1d1f', border: 'none', color: '#f6f6f7', padding: '8px 16px', borderRadius: '999px', fontSize: '13px', fontWeight: 500, cursor: 'pointer', whiteSpace: 'nowrap' }}
              >
                {s.label}
              </button>
            ))}
          </div>
        </nav>

        {/* Quick Facts */}
        <section style={{ marginBottom: '48px' }}>
          <div className="card" style={{ padding: '20px', overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
              <tbody>
                {[
                  ['Event', 'Cryoveil Witch Gold Spin'],
                  ['Starts', '18 December 2026, 5:30 AM IST'],
                  ['Ends', '26 January 2027'],
                  ['Game version', 'BGMI 4.7'],
                  ['Theme', 'Ice sorceress'],
                  ['Main outfit', 'Cryoveil Witch Set'],
                  ['Weapon skin', 'Cryoveil Witch - Groza (Lv. 1), upgradable'],
                ].map(([label, value], i) => (
                  <tr key={i} style={{ borderBottom: i < 6 ? '1px solid #27282b' : 'none' }}>
                    <td style={{ padding: '12px 16px', color: '#9a9b9e', width: '140px' }}>{label}</td>
                    <td style={{ padding: '12px 16px', fontWeight: 500 }}>{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* What is the set */}
        <section id="set" style={{ marginBottom: '48px' }}>
          <h2>What is the Cryoveil Witch Set?</h2>
          <div className="text-col">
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
          <div style={{ display: 'grid', gap: '12px', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', marginBottom: '24px' }}>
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
          <div style={{ display: 'grid', gap: '16px', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' }}>
            {items.map((item, i) => (
              <div
                key={i}
                className="card"
                style={{ padding: item.large ? '24px' : '20px' }}
              >
                <h3 style={{ fontSize: item.large ? '18px' : '16px', fontWeight: 600, marginBottom: '8px' }}>{item.name}</h3>
                <p className="text-muted" style={{ fontSize: '14px' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Groza */}
        <section id="groza" style={{ marginBottom: '48px' }}>
          <h2>The Groza skin, and why it matters</h2>
          <div style={{ display: 'grid', gap: '20px', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', marginBottom: '20px' }}>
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
          <div style={{ display: 'grid', gap: '12px', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', marginBottom: '20px' }}>
            {[
              ['Ammo', '7.62mm'],
              ['Magazine', '30, or 40 extended'],
              ['Found in', 'Airdrops'],
              ['Best range', 'Close'],
            ].map(([label, value], i) => (
              <div key={i} className="card" style={{ padding: '16px', textAlign: 'center' }}>
                <p className="text-muted" style={{ fontSize: '12px', marginBottom: '4px' }}>{label}</p>
                <p style={{ fontWeight: 600, fontSize: '14px' }}>{value}</p>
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
          <p className="text-col" style={{ marginBottom: '24px' }}>
            A Gold Spin is a premium lucky spin that runs for a limited time. You spend UC to draw, and each draw gives a random reward.
          </p>
          <div style={{ display: 'grid', gap: '16px', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', marginBottom: '20px' }}>
            {[
              'Open the event in BGMI while it is live.',
              'Check the prize pool, draw cost and rules on the event page.',
              'Use UC to draw.',
              'Claim your rewards and equip them from your inventory.',
            ].map((step, i) => (
              <div key={i} className="card" style={{ padding: '20px', display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                <span style={{ background: '#c2f800', color: '#141314', width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, flexShrink: 0 }}>
                  {i + 1}
                </span>
                <p style={{ fontSize: '15px' }}>{step}</p>
              </div>
            ))}
          </div>

          {/* Glacier Gem info box */}
          <div className="card" style={{ padding: '20px', marginBottom: '20px', borderLeft: '4px solid #6eb5ff' }}>
            <p style={{ fontWeight: 600, marginBottom: '8px', color: '#6eb5ff' }}>What is a Glacier Gem?</p>
            <p className="text-muted" style={{ fontSize: '14px' }}>
              Glacier Gem is the redemption item for the Cryoveil Witch event. You exchange it for rewards in the event's redeem section. Before the spin, players could trade in Wolfborne Tablets from the Greatwolf Fenrir event for Glacier Gems. That pre-order trade-in ran from 11 December to 18 December 2026, 5:29 AM.
            </p>
          </div>

          <div className="card" style={{ padding: '16px', background: '#1f2022' }}>
            <p className="text-muted" style={{ fontSize: '14px' }}>
              <strong style={{ color: '#f6f6f7' }}>Note:</strong> Rewards are based on luck. More draws do not guarantee a specific item unless the rules in the game say so.
            </p>
          </div>
        </section>

        {/* UC Plan */}
        <section id="uc-plan" style={{ marginBottom: '48px' }}>
          <h2>How to plan your UC</h2>
          <div style={{ display: 'grid', gap: '16px', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', marginBottom: '24px' }}>
            {[
              { title: 'Know the cost', text: "BGMI's pre-order screen listed 10 draws at a regular price of 540 UC. Check the event page for the current price before you top up." },
              { title: 'Set a limit', text: 'Decide how much UC you are happy to spend without getting the main set. Stop when you reach it.' },
              { title: 'Top up what you need', text: 'Buy a pack that matches your limit, not the biggest one.' },
            ].map((card, i) => (
              <div key={i} className="card" style={{ padding: '24px' }}>
                <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '12px' }}>{card.title}</h3>
                <p className="text-muted" style={{ fontSize: '15px' }}>{card.text}</p>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
            <a href="https://www.swag.gg/gift-cards/bgmi" className="lime-btn">Check UC packs on Swag</a>
            <a href="https://www.swag.gg/missions" className="text-link" style={{ fontSize: '15px' }}>Or play Swag Missions for a chance to win UC</a>
          </div>
        </section>

        {/* Compare */}
        <section id="compare" style={{ marginBottom: '48px' }}>
          <h2>Cryoveil Witch vs Greatwolf Fenrir</h2>
          <p className="text-col text-muted" style={{ marginBottom: '24px' }}>
            Both are Ultimate Sets from the BGMI 4.7 season. Which one suits you?
          </p>
          <div className="card" style={{ padding: '20px', overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px', minWidth: '500px' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #27282b' }}>
                  <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600 }}></th>
                  <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600 }}>Cryoveil Witch</th>
                  <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600 }}>Greatwolf Fenrir</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Dates', '18 Dec 2026 – 26 Jan 2027', '25 Nov – 31 Dec 2026'],
                  ['Theme', 'Ice sorceress', 'Norse wolf warrior'],
                  ['Weapon skin', 'Groza', 'S12K'],
                  ['Weapon type', 'Assault rifle', 'Shotgun'],
                  ['Glider', 'Rimeflow Squid Glider (ice squid)', 'Sunmoon Twilight Glider (two wolves)'],
                  ['Pick it if', 'You like frost looks and assault rifles', 'You like fierce looks and shotguns'],
                ].map(([label, cw, gf], i) => (
                  <tr key={i} style={{ borderBottom: i < 5 ? '1px solid #27282b' : 'none' }}>
                    <td style={{ padding: '12px 16px', color: '#9a9b9e' }}>{label}</td>
                    <td style={{ padding: '12px 16px' }}>{cw}</td>
                    <td style={{ padding: '12px 16px' }}>{gf}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Timeline */}
        <section style={{ marginBottom: '48px' }}>
          <h2>Recent BGMI Gold Spins</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {timeline.map((t, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  padding: '12px 16px',
                  background: t.highlight ? '#1c1d1f' : 'transparent',
                  borderRadius: '12px',
                  borderLeft: t.highlight ? '4px solid #c2f800' : '4px solid #27282b',
                }}
              >
                <span className="text-muted" style={{ fontSize: '13px', width: '100px', flexShrink: 0 }}>{t.month}</span>
                <span style={{ fontWeight: t.highlight ? 600 : 400 }}>
                  {t.name}
                  {t.note && <span className="text-muted" style={{ marginLeft: '8px', fontSize: '14px' }}>{t.note}</span>}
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
                    padding: '20px',
                    background: 'transparent',
                    border: 'none',
                    color: '#f6f6f7',
                    textAlign: 'left',
                    cursor: 'pointer',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    fontSize: '15px',
                    fontWeight: 500,
                  }}
                >
                  {faq.q}
                  <span style={{ fontSize: '20px', marginLeft: '16px' }}>{openFaq === i ? '−' : '+'}</span>
                </button>
                {openFaq === i && (
                  <div style={{ padding: '0 20px 20px' }}>
                    <p className="text-muted" style={{ fontSize: '15px' }}>{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* More from BGMI */}
        <section style={{ marginBottom: '32px' }}>
          <h2>More from BGMI this winter</h2>
          <div style={{ display: 'grid', gap: '16px', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
            {[
              { name: 'Samay Raina in BGMI', href: 'https://bgmi-events.apps.grok.bot/#samay-raina' },
              { name: 'Godzilla returns', href: 'https://bgmi-events.apps.grok.bot/#godzilla' },
              { name: 'Greatwolf Fenrir Gold Spin', href: 'https://bgmi-events.apps.grok.bot/#greatwolf-fenrir' },
            ].map((card, i) => (
              <a key={i} href={card.href} className="card" style={{ padding: '24px', display: 'block' }}>
                <h3 style={{ fontSize: '16px', fontWeight: 600 }}>{card.name}</h3>
                <span className="text-link" style={{ fontSize: '14px', marginTop: '8px', display: 'inline-block' }}>View →</span>
              </a>
            ))}
          </div>
        </section>

        {/* Footer CTA */}
        <div className="card" style={{ padding: '32px', textAlign: 'center' }}>
          <p className="text-muted" style={{ marginBottom: '16px' }}>See more gaming news and events on Swag</p>
          <a href="https://bgmi-events.apps.grok.bot/" className="ghost-btn">View News and Events</a>
        </div>
      </main>
    </div>
  )
}
