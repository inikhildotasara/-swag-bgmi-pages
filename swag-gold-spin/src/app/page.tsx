'use client'

const ucPacks = [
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

const items = [
  'Cryoveil Witch Set',
  'Cryoveil Witch Cover',
  'Cryoveil Witch - Groza (Lv. 1)',
  'Rimeflow Squid Glider',
  'Cryoveil Witch Backpack',
  'Cryoveil Witch Grenade',
  'Cryoveil Witch Molotov Cocktail',
]

const faqs = [
  {
    q: 'What is BGMI Gold Spin?',
    a: 'BGMI Gold Spin is a limited-time lucky spin event where you can win exclusive items like skins, outfits, and weapon upgrades by spending UC.',
  },
  {
    q: 'How do I top up UC for Gold Spin?',
    a: 'Enter your BGMI User ID on Swag, choose a UC pack, pay, and UC is credited to your account. No BGMI password or OTP needed.',
  },
  {
    q: 'When does the Cryoveil Witch Gold Spin start?',
    a: 'The Cryoveil Witch Gold Spin event starts on 18 December 2026 in BGMI version 4.7.',
  },
  {
    q: 'Kya Swag se UC lene mein password dena padta hai?',
    a: 'Nahi, sirf apna BGMI User ID dena hota hai. Password ya OTP ki zaroorat nahi hai.',
  },
  {
    q: 'What items can I get in the Cryoveil Witch Gold Spin?',
    a: 'You can get the Cryoveil Witch Set, Cryoveil Witch Cover, upgradable Groza skin, Rimeflow Squid Glider, Backpack, Grenade, and Molotov Cocktail skins.',
  },
]

export default function GoldSpinPage() {
  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Header */}
      <header style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '16px 20px',
        borderBottom: '1px solid var(--border)',
        maxWidth: '1200px',
        margin: '0 auto',
      }}>
        <a href="https://www.swag.gg" style={{ fontWeight: 700, fontSize: '24px' }}>
          Swag
        </a>
        <a
          href="https://www.swag.gg"
          style={{
            backgroundColor: 'var(--lime)',
            color: 'var(--lime-text)',
            padding: '10px 20px',
            borderRadius: '999px',
            fontWeight: 600,
            fontSize: '14px',
          }}
        >
          Get Started
        </a>
      </header>

      {/* Main Content */}
      <main style={{ maxWidth: '800px', margin: '0 auto', padding: '24px 20px 60px' }}>
        {/* Breadcrumb */}
        <nav style={{ marginBottom: '20px' }}>
          <ol style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '8px',
            listStyle: 'none',
            fontSize: '14px',
            color: 'var(--text-secondary)',
          }}>
            <li><a href="https://www.swag.gg" style={{ color: 'var(--text-secondary)' }}>Home</a></li>
            <li>/</li>
            <li><a href="https://www.swag.gg/gift-cards/bgmi" style={{ color: 'var(--text-secondary)' }}>BGMI</a></li>
            <li>/</li>
            <li><a href="#" style={{ color: 'var(--text-secondary)' }}>Events</a></li>
            <li>/</li>
            <li style={{ color: 'var(--text)' }}>Gold Spin</li>
          </ol>
        </nav>

        {/* H1 */}
        <h1 style={{
          fontSize: '28px',
          fontWeight: 700,
          lineHeight: 1.3,
          marginBottom: '8px',
        }}>
          BGMI Gold Spin: Cryoveil Witch Set, Date and Items
        </h1>

        {/* Updated date */}
        <p style={{
          fontSize: '14px',
          color: 'var(--text-secondary)',
          marginBottom: '24px',
        }}>
          Updated 16 December 2026
        </p>

        {/* Banner */}
        <div style={{
          borderRadius: '24px',
          overflow: 'hidden',
          marginBottom: '24px',
          backgroundColor: '#1a1a2e',
        }}>
          <img
            src="/cryoveil-witch-wide.png"
            alt="Cryoveil Witch Ultimate Set banner for BGMI Gold Spin event"
            style={{ width: '100%', height: 'auto', display: 'block' }}
            onError={(e) => {
              const target = e.target as HTMLImageElement
              target.style.display = 'none'
              const fallback = document.createElement('div')
              fallback.style.cssText = 'padding:60px 20px;text-align:center;color:var(--text-secondary);'
              fallback.textContent = 'Cryoveil Witch Gold Spin'
              target.parentNode?.appendChild(fallback)
            }}
          />
        </div>

        {/* Intro */}
        <p style={{ marginBottom: '24px', color: 'var(--text)' }}>
          The Cryoveil Witch Gold Spin brings a new Ultimate Set to BGMI with an upgradable Groza weapon skin. 
          Top up UC from Swag to spin for exclusive rewards.
        </p>

        {/* Buttons */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '12px',
          marginBottom: '32px',
        }}>
          <a
            href="https://www.swag.gg/gift-cards/bgmi"
            style={{
              backgroundColor: 'var(--lime)',
              color: 'var(--lime-text)',
              padding: '14px 24px',
              borderRadius: '999px',
              fontWeight: 600,
              fontSize: '15px',
            }}
          >
            Buy BGMI UC
          </a>
          <a
            href="https://www.swag.gg/missions"
            style={{
              backgroundColor: 'var(--card)',
              color: 'var(--text)',
              padding: '14px 24px',
              borderRadius: '999px',
              fontWeight: 600,
              fontSize: '15px',
              border: '1px solid var(--border)',
            }}
          >
            Win UC on Missions
          </a>
        </div>

        {/* Event Details Card */}
        <div style={{
          backgroundColor: 'var(--card)',
          borderRadius: '24px',
          padding: '24px',
          marginBottom: '32px',
        }}>
          <h2 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '16px' }}>Event Details</h2>
          <div style={{ display: 'grid', gap: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border)', paddingBottom: '12px' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Event</span>
              <span style={{ fontWeight: 500 }}>Cryoveil Witch Gold Spin</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border)', paddingBottom: '12px' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Starts</span>
              <span style={{ fontWeight: 500 }}>18 December 2026</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border)', paddingBottom: '12px' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Game version</span>
              <span style={{ fontWeight: 500 }}>BGMI 4.7</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Highlight</span>
              <span style={{ fontWeight: 500 }}>Upgradable Groza</span>
            </div>
          </div>
        </div>

        {/* What is Gold Spin */}
        <section style={{ marginBottom: '32px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '12px' }}>What is a Gold Spin?</h2>
          <p style={{ color: 'var(--text-secondary)' }}>
            Gold Spin is a limited-time lucky spin event in BGMI. You spend UC to spin and win exclusive items 
            like outfits, weapon skins, and accessories. Each spin gives you a random reward from the prize pool.
          </p>
        </section>

        {/* Items */}
        <section style={{ marginBottom: '32px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '16px' }}>Items in This Gold Spin</h2>
          <div style={{
            backgroundColor: 'var(--card)',
            borderRadius: '24px',
            padding: '20px',
          }}>
            <ul style={{ listStyle: 'none', display: 'grid', gap: '12px' }}>
              {items.map((item, i) => (
                <li key={i} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px 16px',
                  backgroundColor: 'var(--card-inner)',
                  borderRadius: '12px',
                }}>
                  <span style={{
                    width: '8px',
                    height: '8px',
                    backgroundColor: 'var(--lime)',
                    borderRadius: '50%',
                    flexShrink: 0,
                  }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* UC Packs */}
        <section style={{ marginBottom: '32px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '16px' }}>UC Packs and Prices</h2>
          <div style={{
            backgroundColor: 'var(--card)',
            borderRadius: '24px',
            padding: '20px',
          }}>
            <div style={{ display: 'grid', gap: '8px' }}>
              {ucPacks.map((pack, i) => (
                <div key={i} style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '14px 16px',
                  backgroundColor: 'var(--card-inner)',
                  borderRadius: '12px',
                }}>
                  <span>
                    {pack.uc.toLocaleString()} + {pack.bonus.toLocaleString()} bonus UC
                  </span>
                  <span style={{ fontWeight: 600, color: 'var(--lime)' }}>
                    ₹{pack.price.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
            <p style={{
              marginTop: '16px',
              fontSize: '13px',
              color: 'var(--text-secondary)',
            }}>
              Prices as of 16 December 2026. Checkout shows the current price.
            </p>
          </div>
        </section>

        {/* How to Top Up */}
        <section style={{ marginBottom: '32px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '12px' }}>How to Top Up UC</h2>
          <div style={{
            backgroundColor: 'var(--card)',
            borderRadius: '24px',
            padding: '24px',
          }}>
            <ol style={{ listStyle: 'none', display: 'grid', gap: '16px', counterReset: 'step' }}>
              {[
                'Enter your BGMI User ID on Swag',
                'Choose a UC pack',
                'Complete the payment',
                'UC is credited to your account',
              ].map((step, i) => (
                <li key={i} style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                  <span style={{
                    width: '28px',
                    height: '28px',
                    backgroundColor: 'var(--card-inner)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '14px',
                    fontWeight: 600,
                    flexShrink: 0,
                  }}>
                    {i + 1}
                  </span>
                  <span style={{ paddingTop: '3px' }}>{step}</span>
                </li>
              ))}
            </ol>
            <p style={{
              marginTop: '16px',
              fontSize: '14px',
              color: 'var(--text-secondary)',
            }}>
              No BGMI password or OTP needed.
            </p>
          </div>
        </section>

        {/* FAQs */}
        <section style={{ marginBottom: '32px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '16px' }}>FAQs</h2>
          <div style={{ display: 'grid', gap: '12px' }}>
            {faqs.map((faq, i) => (
              <details key={i} style={{
                backgroundColor: 'var(--card)',
                borderRadius: '16px',
                padding: '20px',
              }}>
                <summary style={{
                  fontWeight: 500,
                  cursor: 'pointer',
                  listStyle: 'none',
                }}>
                  {faq.q}
                </summary>
                <p style={{
                  marginTop: '12px',
                  color: 'var(--text-secondary)',
                  fontSize: '15px',
                }}>
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* Events Hub Link */}
        <div style={{
          backgroundColor: 'var(--card)',
          borderRadius: '24px',
          padding: '24px',
          textAlign: 'center',
        }}>
          <p style={{ marginBottom: '16px', color: 'var(--text-secondary)' }}>
            See all BGMI events on Swag
          </p>
          <a
            href="https://www.swag.gg/gift-cards/bgmi"
            style={{
              display: 'inline-block',
              backgroundColor: 'var(--card-inner)',
              color: 'var(--text)',
              padding: '12px 24px',
              borderRadius: '999px',
              fontWeight: 600,
              fontSize: '15px',
              border: '1px solid var(--border)',
            }}
          >
            View Events Hub
          </a>
        </div>
      </main>
    </div>
  )
}
