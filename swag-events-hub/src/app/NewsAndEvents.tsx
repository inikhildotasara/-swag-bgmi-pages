'use client'

import { useEffect, useState } from 'react'
import { lead, news, events, faqs, type EventItem, type NewsItem, type DateToKnow, type ItemType } from './content'
import { formatLongDate, formatShortDate, type Status } from './status'

type TypeFilter = 'All' | 'News' | 'Events'

type Props = {
  games: string[]
  statuses: Record<string, Status>
  upcomingDates: DateToKnow[]
}

const LARGE_LIVE_COUNT = 4

function matches(item: { game: string; type: ItemType }, game: string, type: TypeFilter) {
  if (game !== 'All games' && item.game !== game) return false
  if (type === 'News' && item.type !== 'News') return false
  if (type === 'Events' && item.type !== 'Event') return false
  return true
}

function GameTag({ game }: { game: string }) {
  return <span className="tag tag-game">{game}</span>
}

function TypeTag({ type }: { type: ItemType }) {
  return <span className="tag tag-type">{type}</span>
}

function StatusBadge({ status }: { status: Status }) {
  if (status === 'live') return <span className="status status-live"><span className="dot" aria-hidden="true" />Live</span>
  if (status === 'upcoming') return <span className="status status-upcoming">Upcoming</span>
  return <span className="status status-ended">Ended</span>
}

function Tags({ item, status }: { item: { game: string; type: ItemType }; status?: Status }) {
  return (
    <div className="tags">
      <GameTag game={item.game} />
      <TypeTag type={item.type} />
      {status && <StatusBadge status={status} />}
    </div>
  )
}

function LeadStory({ status }: { status: Status }) {
  const b = lead.banner!
  return (
    <article id={lead.id} className="lead card">
      <picture>
        {b.mobile && <source media="(max-width: 767px)" srcSet={b.mobile} />}
        <img src={b.wide} alt={b.alt} width={b.width} height={b.height} className="banner" />
      </picture>
      <div className="lead-body">
        <div className="lead-meta">
          <Tags item={lead} status={status} />
          <span className="date-label">{lead.dateLabel}</span>
        </div>
        <h2 className="lead-title">{lead.title}</h2>
        <p className="lead-text">{lead.body}</p>
        {lead.cta && (
          <a className="btn btn-lime" href={lead.cta.href}>{lead.cta.label}</a>
        )}
      </div>
    </article>
  )
}

function NewsCard({ item }: { item: NewsItem }) {
  return (
    <article id={item.id} className="card news-card">
      <div className="news-top">
        <Tags item={item} />
        <time dateTime={item.date} className="date-label">{formatLongDate(item.date)}</time>
      </div>
      <h3 className="news-title">{item.title}</h3>
      <p className="body-text">{item.body}</p>
      <div className="news-links">
        {item.link && <a className="text-link" href={item.link.href}>{item.link.label} →</a>}
        <a className="source-link" href={item.source} target="_blank" rel="noopener noreferrer">Source ↗</a>
      </div>
    </article>
  )
}

function EventLinks({ item }: { item: EventItem }) {
  return (
    <>
      {item.cta && <a className="btn btn-lime" href={item.cta.href}>{item.cta.label}</a>}
      {item.link && <a className="text-link" href={item.link.href}>{item.link.label} →</a>}
    </>
  )
}

function LargeEventCard({ item, status }: { item: EventItem; status: Status }) {
  return (
    <article id={item.id} className="card event-large">
      <Tags item={item} status={status} />
      <h3 className="event-large-title">{item.title}</h3>
      <p className="event-dates">{item.dateLabel}</p>
      <p className="body-text">{item.body}</p>
      {item.lookFor && (
        <div className="look-for">
          <span className="look-for-label">Look for</span>
          <ul>
            {item.lookFor.map(x => <li key={x}>{x}</li>)}
          </ul>
        </div>
      )}
      {(item.cta || item.link) && <div className="card-actions"><EventLinks item={item} /></div>}
    </article>
  )
}

function SmallEventCard({ item, status }: { item: EventItem; status: Status }) {
  return (
    <article id={item.id} className="card event-small">
      <Tags item={item} status={status} />
      <h3 className="event-small-title">{item.title}</h3>
      <p className="event-dates small">{item.dateLabel}</p>
      <p className="body-text small">{item.body}</p>
      {(item.cta || item.link) && <div className="card-actions"><EventLinks item={item} /></div>}
    </article>
  )
}

function ComingRow({ item, status }: { item: EventItem; status: Status }) {
  const { day, month } = formatShortDate(item.start)
  return (
    <article id={item.id} className="coming-row">
      <div className="cal" aria-hidden="true">
        <span className="cal-month">{month}</span>
        <span className="cal-day">{day}</span>
      </div>
      <div className="coming-body">
        <Tags item={item} status={status} />
        <h3 className="coming-title">{item.title}</h3>
        <p className="event-dates small">{item.dateLabel}</p>
        <p className="body-text">{item.body}</p>
        {(item.cta || item.link) && <div className="card-actions"><EventLinks item={item} /></div>}
      </div>
    </article>
  )
}

function PastRow({ item, status }: { item: EventItem; status: Status }) {
  return (
    <article id={item.id} className="past-row">
      <div className="past-head">
        <Tags item={item} status={status} />
        <span className="date-label">{item.dateLabel}</span>
      </div>
      <h3 className="past-title">{item.title}</h3>
      <p className="body-text">{item.body}</p>
      {item.link && <a className="text-link" href={item.link.href}>{item.link.label} →</a>}
    </article>
  )
}

function FilterRow({ label, options, value, onChange }: { label: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="filter-row" role="group" aria-label={label}>
      <span className="filter-label">{label}</span>
      <div className="filter-options">
        {options.map(o => (
          <button
            key={o}
            type="button"
            className={`chip${value === o ? ' chip-active' : ''}`}
            aria-pressed={value === o}
            onClick={() => onChange(o)}
          >
            {o}
          </button>
        ))}
      </div>
    </div>
  )
}

export default function NewsAndEvents({ games, statuses, upcomingDates }: Props) {
  const [game, setGame] = useState('All games')
  const [type, setType] = useState<TypeFilter>('All')
  const [showAllLive, setShowAllLive] = useState(false)

  const showLead = matches(lead, game, type)
  const visibleNews = news.filter(n => matches(n, game, type))
  const visibleDates = upcomingDates.filter(d => matches(d, game, type))
  const filteredEvents = events.filter(e => matches(e, game, type))
  const live = filteredEvents.filter(e => statuses[e.id] === 'live')
  const coming = filteredEvents.filter(e => statuses[e.id] === 'upcoming')
  const past = filteredEvents
    .filter(e => statuses[e.id] === 'ended')
    .sort((a, b) => (a.end < b.end ? 1 : a.end > b.end ? -1 : 0))
  const liveLarge = live.slice(0, LARGE_LIVE_COUNT)
  const liveSmall = live.slice(LARGE_LIVE_COUNT)
  const nothing = !showLead && !visibleNews.length && !visibleDates.length && !live.length && !coming.length && !past.length
  const total = (showLead ? 1 : 0) + visibleNews.length + live.length + coming.length + past.length

  useEffect(() => {
    const reveal = () => {
      const id = decodeURIComponent(location.hash.slice(1))
      if (!id) return
      const el = document.getElementById(id)
      if (!el) return
      if (el.closest('.live-small')) setShowAllLive(true)
      requestAnimationFrame(() => el.scrollIntoView({ block: 'start', behavior: 'instant' }))
    }
    reveal()
    // The web font changes text height after the browser's own jump to the hash.
    document.fonts?.ready.then(reveal)
    window.addEventListener('hashchange', reveal)
    return () => window.removeEventListener('hashchange', reveal)
  }, [])

  const reset = () => { setGame('All games'); setType('All') }

  return (
    <div className="site">
      <header className="site-header">
        <div className="wrap header-inner">
          <a href="https://www.swag.gg" aria-label="Swag home">
            <img src="/swag-logo.png" alt="Swag" width={297} height={78} className="logo" />
          </a>
          <a href="https://www.swag.gg" className="btn btn-lime btn-sm">Get Started</a>
        </div>
      </header>

      <main className="wrap main">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <a href="https://www.swag.gg">Home</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">News and Events</span>
        </nav>

        <h1 className="h1">Gaming News and Events</h1>
        <p className="intro">What is new, what is live and what is next in the games you play.</p>
        <p className="updated">Updated 18 December 2026</p>

        <div className="filters">
          <FilterRow label="Game" options={['All games', ...games]} value={game} onChange={setGame} />
          <FilterRow label="Type" options={['All', 'News', 'Events']} value={type} onChange={v => setType(v as TypeFilter)} />
          <p className="filter-count" aria-live="polite">
            {nothing ? 'Nothing to show for this filter' : `Showing ${total} ${total === 1 ? 'item' : 'items'}`}
            {(game !== 'All games' || type !== 'All') && (
              <button type="button" className="clear" onClick={reset}>Clear filters</button>
            )}
          </p>
        </div>

        {nothing && (
          <div className="card empty">
            <p className="empty-title">No {type === 'All' ? 'items' : type.toLowerCase()} for {game} right now.</p>
            <button type="button" className="btn btn-outline" onClick={reset}>Show everything</button>
          </div>
        )}

        {showLead && (
          <section className="section" aria-label="Lead story">
            <LeadStory status={statuses[lead.id]} />
          </section>
        )}

        {visibleNews.length > 0 && (
          <section className="section" aria-labelledby="latest-news">
            <h2 id="latest-news" className="h2">Latest news</h2>
            <div className="grid-2">
              {visibleNews.map(n => <NewsCard key={n.id} item={n} />)}
            </div>
          </section>
        )}

        {visibleDates.length > 0 && (
          <section className="section" aria-labelledby="dates-to-know">
            <h2 id="dates-to-know" className="h2">Dates to know</h2>
            <ol className="dates-strip">
              {visibleDates.map(d => {
                const { day, month } = formatShortDate(d.date)
                return (
                  <li key={d.date + d.label}>
                    <a href={`#${d.targetId}`} className="date-chip">
                      <span className="date-chip-date"><strong>{day}</strong> {month}</span>
                      <GameTag game={d.game} />
                      <span className="date-chip-label">{d.label}</span>
                    </a>
                  </li>
                )
              })}
            </ol>
          </section>
        )}

        {live.length > 0 && (
          <section className={`section live${showAllLive ? ' live-expanded' : ''}`} aria-labelledby="live-events">
            <h2 id="live-events" className="h2">Live events</h2>
            <div className="grid-2 live-large">
              {liveLarge.map(e => <LargeEventCard key={e.id} item={e} status="live" />)}
            </div>
            {liveSmall.length > 0 && (
              <>
                <div className="grid-3 live-small">
                  {liveSmall.map(e => <SmallEventCard key={e.id} item={e} status="live" />)}
                </div>
                {!showAllLive && (
                  <button type="button" className="btn btn-outline show-all" onClick={() => setShowAllLive(true)}>
                    Show all live events ({live.length})
                  </button>
                )}
              </>
            )}
          </section>
        )}

        {coming.length > 0 && (
          <section className="section" aria-labelledby="coming-next">
            <h2 id="coming-next" className="h2">Coming next</h2>
            <div className="coming-list">
              {coming.map(e => <ComingRow key={e.id} item={e} status="upcoming" />)}
            </div>
          </section>
        )}

        {past.length > 0 && (
          <section className="section" aria-labelledby="events-to-remember">
            <h2 id="events-to-remember" className="h2">Events to remember</h2>
            <div className="past-list">
              {past.map(e => <PastRow key={e.id} item={e} status="ended" />)}
            </div>
          </section>
        )}

        <section className="section" aria-labelledby="faqs">
          <h2 id="faqs" className="h2">FAQs</h2>
          <div className="faq-list">
            {faqs.map((f, i) => (
              <details key={f.q} className="faq" open={i === 0}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap footer-inner">
          <a href="https://www.swag.gg" aria-label="Swag home">
            <img src="/swag-logo.png" alt="Swag" width={297} height={78} className="logo logo-sm" />
          </a>
          <a className="text-link" href="https://www.swag.gg/gift-cards/bgmi">Buy BGMI UC on Swag</a>
        </div>
      </footer>
    </div>
  )
}
