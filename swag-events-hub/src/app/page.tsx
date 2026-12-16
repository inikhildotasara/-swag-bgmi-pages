'use client'

import { useState } from 'react'

type EventStatus = 'live' | 'upcoming' | 'past'
type GameFilter = 'all' | 'bgmi'

interface GameEvent {
  id: string
  name: string
  status: EventStatus
  startDate?: string
  endDate?: string
  description: string
  link?: string
  hasBanner?: boolean
  isFeatured?: boolean
  game: 'bgmi'
}

const events: GameEvent[] = [
  {
    id: 'cryoveil-witch',
    name: 'Cryoveil Witch Gold Spin',
    status: 'upcoming',
    startDate: '18 December 2026',
    description: 'Get the Cryoveil Witch Ultimate Set with upgradable Groza',
    hasBanner: true,
    isFeatured: true,
    game: 'bgmi',
  },
  {
    id: 'samay-raina',
    name: 'Samay Raina Collab',
    status: 'live',
    startDate: '9 December 2026',
    endDate: '18 January 2027',
    description: 'Special collaboration event with Samay Raina',
    game: 'bgmi',
  },
  {
    id: 'greatwolf-fenrir',
    name: 'Greatwolf Fenrir Gold Spin',
    status: 'live',
    startDate: '25 November 2026',
    description: 'Spin for the Greatwolf Fenrir set and weapon skins',
    game: 'bgmi',
  },
  {
    id: 'snow-festival',
    name: 'Snow Festival',
    status: 'upcoming',
    startDate: '17 December 2026',
    description: 'Winter festival with snow activities in BGMI',
    game: 'bgmi',
  },
  {
    id: 'uc-up',
    name: 'UC UP',
    status: 'upcoming',
    description: 'Bonus UC on purchases',
    game: 'bgmi',
  },
  {
    id: 'kiaraa-showdown',
    name: 'Kiaraa Showdown',
    status: 'past',
    startDate: '8 October 2026',
    endDate: '17 November 2026',
    description: "Swag's Diwali BGMI event, with 4.8 lakh+ players",
    link: 'https://www.swag.gg/missions/kiaraa-showdown',
    game: 'bgmi',
  },
  {
    id: 'naruto-collab',
    name: 'Naruto Collab',
    status: 'past',
    startDate: '16 July 2026',
    endDate: '14 September 2026',
    description: 'Naruto-themed collaboration event',
    game: 'bgmi',
  },
  {
    id: 'ferrari-collab',
    name: 'Ferrari Collab',
    status: 'past',
    startDate: '16 July 2026',
    endDate: '7 September 2026',
    description: 'Ferrari-themed vehicle skins and rewards',
    game: 'bgmi',
  },
]

const faqs = [
  {
    q: 'How do I find current BGMI events?',
    a: 'Check this events hub for a list of live, upcoming, and past BGMI events. We update it regularly with new events.',
  },
  {
    q: 'What is Swag Missions?',
    a: 'Swag Missions are free challenges where you can win UC and other rewards by completing tasks in BGMI.',
  },
  {
    q: 'Where can I buy BGMI UC?',
    a: 'You can buy BGMI UC from Swag at swag.gg. Enter your BGMI User ID, choose a pack, and pay. No password needed.',
  },
  {
    q: 'Are past events still available?',
    a: 'No, past events have ended and are no longer available to participate in. Check the upcoming events section for future opportunities.',
  },
]

function StatusBadge({ status }: { status: EventStatus }) {
  const styles: Record<EventStatus, { bg: string; text: string; label: string }> = {
    live: { bg: '#c2f800', text: '#201e1f', label: 'Live' },
    upcoming: { bg: '#27282b', text: '#f6f6f7', label: 'Upcoming' },
    past: { bg: '#27282b', text: '#b9b9bb', label: 'Ended' },
  }
  
  const style = styles[status]
  
  return (
    <span style={{
      display: 'inline-block',
      padding: '4px 12px',
      borderRadius: '999px',
      fontSize: '12px',
      fontWeight: 600,
      backgroundColor: style.bg,
      color: style.text,
    }}>
      {style.label}
    </span>
  )
}

function GameTag({ game }: { game: string }) {
  return (
    <span style={{
      display: 'inline-block',
      padding: '4px 10px',
      borderRadius: '6px',
      fontSize: '11px',
      fontWeight: 600,
      backgroundColor: '#3a3a4a',
      color: '#f6f6f7',
      textTransform: 'uppercase',
      letterSpacing: '0.5px',
    }}>
      {game}
    </span>
  )
}

function EventCard({ event, goldSpinPageUrl }: { event: GameEvent; goldSpinPageUrl: string }) {
  const dateText = event.status === 'upcoming' && !event.startDate
    ? 'Dates coming soon'
    : event.status === 'past'
    ? `${event.startDate} – ${event.endDate}`
    : event.endDate
    ? `${event.startDate} – ${event.endDate}`
    : event.status === 'live'
    ? `Live since ${event.startDate}`
    : `Starts ${event.startDate}`

  const isClickable = event.id === 'cryoveil-witch' || event.link

  return (
    <div style={{
      backgroundColor: 'var(--card)',
      borderRadius: '24px',
      overflow: 'hidden',
    }}>
      {event.hasBanner && (
        <div style={{ backgroundColor: '#1a1a2e' }}>
          <img
            src="/cryoveil-witch-wide.png"
            alt={`${event.name} banner`}
            style={{ width: '100%', height: 'auto', display: 'block' }}
            onError={(e) => {
              const target = e.target as HTMLImageElement
              target.style.display = 'none'
            }}
          />
        </div>
      )}
      <div style={{ padding: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px', flexWrap: 'wrap' }}>
          <GameTag game={event.game} />
          <StatusBadge status={event.status} />
          <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
            {dateText}
          </span>
        </div>
        <h3 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '8px' }}>
          {event.name}
        </h3>
        <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
          {event.description}
        </p>
        {isClickable && event.status !== 'past' && (
          <a
            href={event.id === 'cryoveil-witch' ? goldSpinPageUrl : event.link}
            style={{
              display: 'inline-block',
              backgroundColor: 'var(--card-inner)',
              color: 'var(--text)',
              padding: '10px 20px',
              borderRadius: '999px',
              fontWeight: 500,
              fontSize: '14px',
              border: '1px solid var(--border)',
            }}
          >
            View Event
          </a>
        )}
        {event.status === 'past' && event.link && (
          <a
            href={event.link}
            style={{
              display: 'inline-block',
              color: 'var(--text-secondary)',
              fontSize: '14px',
            }}
          >
            View details →
          </a>
        )}
      </div>
    </div>
  )
}

export default function EventsHubPage() {
  const [statusFilter, setStatusFilter] = useState<'all' | EventStatus>('all')
  const [gameFilter, setGameFilter] = useState<GameFilter>('all')
  
  const featuredEvent = events.find(e => e.isFeatured)
  const filteredEvents = events.filter(e => {
    const matchesStatus = statusFilter === 'all' || e.status === statusFilter
    const matchesGame = gameFilter === 'all' || e.game === gameFilter
    return matchesStatus && matchesGame
  })

  const goldSpinPageUrl = 'https://bgmi-gold-spin-cryoveil.apps.grok.bot/'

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
      <main style={{ maxWidth: '1000px', margin: '0 auto', padding: '24px 20px 60px' }}>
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
            <li style={{ color: 'var(--text)' }}>News and Events</li>
          </ol>
        </nav>

        {/* H1 */}
        <h1 style={{
          fontSize: '28px',
          fontWeight: 700,
          lineHeight: 1.3,
          marginBottom: '8px',
        }}>
          Gaming News and Events
        </h1>

        {/* Intro */}
        <p style={{
          color: 'var(--text-secondary)',
          marginBottom: '32px',
        }}>
          News and events from the games you play, all in one place.
        </p>

        {/* Featured Event */}
        {featuredEvent && (
          <section style={{ marginBottom: '40px' }}>
            <h2 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '16px' }}>Featured</h2>
            <div style={{
              backgroundColor: 'var(--card)',
              borderRadius: '24px',
              overflow: 'hidden',
            }}>
              <div style={{ backgroundColor: '#1a1a2e' }}>
                <img
                  src="/cryoveil-witch-wide.png"
                  alt="Cryoveil Witch Gold Spin featured banner"
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.style.display = 'none'
                    const fallback = document.createElement('div')
                    fallback.style.cssText = 'width:100%;height:100%;display:flex;align-items:center;justify-content:center;color:var(--text-secondary);font-size:24px;font-weight:600;'
                    fallback.textContent = 'Cryoveil Witch Gold Spin'
                    target.parentNode?.appendChild(fallback)
                  }}
                />
              </div>
              <div style={{ padding: '24px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px', flexWrap: 'wrap' }}>
                  <GameTag game={featuredEvent.game} />
                  <StatusBadge status={featuredEvent.status} />
                  <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                    Starts {featuredEvent.startDate}
                  </span>
                </div>
                <h3 style={{ fontSize: '22px', fontWeight: 600, marginBottom: '12px' }}>
                  {featuredEvent.name}
                </h3>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '20px' }}>
                  {featuredEvent.description}
                </p>
                <a
                  href={goldSpinPageUrl}
                  style={{
                    display: 'inline-block',
                    backgroundColor: 'var(--lime)',
                    color: 'var(--lime-text)',
                    padding: '14px 28px',
                    borderRadius: '999px',
                    fontWeight: 600,
                    fontSize: '15px',
                  }}
                >
                  View Gold Spin
                </a>
              </div>
            </div>
          </section>
        )}

        {/* Game Filters */}
        <div style={{
          display: 'flex',
          gap: '8px',
          marginBottom: '12px',
          flexWrap: 'wrap',
        }}>
          {(['all', 'bgmi'] as const).map((g) => (
            <button
              key={g}
              onClick={() => setGameFilter(g)}
              style={{
                padding: '10px 20px',
                borderRadius: '999px',
                border: 'none',
                fontSize: '14px',
                fontWeight: 500,
                cursor: 'pointer',
                backgroundColor: gameFilter === g ? 'var(--lime)' : 'var(--card)',
                color: gameFilter === g ? 'var(--lime-text)' : 'var(--text)',
              }}
            >
              {g === 'all' ? 'All games' : 'BGMI'}
            </button>
          ))}
        </div>

        {/* Status Filters */}
        <div style={{
          display: 'flex',
          gap: '8px',
          marginBottom: '24px',
          flexWrap: 'wrap',
        }}>
          {(['all', 'live', 'upcoming', 'past'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setStatusFilter(f)}
              style={{
                padding: '10px 20px',
                borderRadius: '999px',
                border: 'none',
                fontSize: '14px',
                fontWeight: 500,
                cursor: 'pointer',
                backgroundColor: statusFilter === f ? 'var(--lime)' : 'var(--card)',
                color: statusFilter === f ? 'var(--lime-text)' : 'var(--text)',
              }}
            >
              {f === 'all' ? 'All' : f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        {/* Event Grid */}
        <section style={{ marginBottom: '40px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '16px' }}>All Events</h2>
          <div style={{
            display: 'grid',
            gap: '20px',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          }}>
            {filteredEvents.map((event) => (
              <EventCard key={event.id} event={event} goldSpinPageUrl={goldSpinPageUrl} />
            ))}
          </div>
          {filteredEvents.length === 0 && (
            <p style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '40px' }}>
              No events found for this filter.
            </p>
          )}
        </section>

        {/* Swag Missions */}
        <section style={{ marginBottom: '32px' }}>
          <div style={{
            backgroundColor: 'var(--card)',
            borderRadius: '24px',
            padding: '24px',
          }}>
            <h2 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '12px' }}>Swag Missions</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '20px' }}>
              Complete free challenges and win UC rewards. No purchase needed.
            </p>
            <a
              href="https://www.swag.gg/missions"
              style={{
                display: 'inline-block',
                backgroundColor: 'var(--lime)',
                color: 'var(--lime-text)',
                padding: '14px 24px',
                borderRadius: '999px',
                fontWeight: 600,
                fontSize: '15px',
              }}
            >
              Join for free
            </a>
          </div>
        </section>

        {/* Buy UC */}
        <section style={{ marginBottom: '32px' }}>
          <div style={{
            backgroundColor: 'var(--card)',
            borderRadius: '24px',
            padding: '24px',
          }}>
            <h2 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '12px' }}>Buy BGMI UC</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '20px' }}>
              Top up UC to participate in Gold Spin events. Enter your BGMI User ID and pay. No password needed.
            </p>
            <a
              href="https://www.swag.gg/gift-cards/bgmi"
              style={{
                display: 'inline-block',
                backgroundColor: 'var(--card-inner)',
                color: 'var(--text)',
                padding: '14px 24px',
                borderRadius: '999px',
                fontWeight: 600,
                fontSize: '15px',
                border: '1px solid var(--border)',
              }}
            >
              Buy BGMI UC
            </a>
          </div>
        </section>

        {/* FAQs */}
        <section>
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
      </main>
    </div>
  )
}
