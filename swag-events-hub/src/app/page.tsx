import NewsAndEvents from './NewsAndEvents'
import { lead, news, events, datesToKnow, faqs, gamesInContent, SITE_URL } from './content'
import { resolveNow, eventStatus, dayHasPassed, type Status } from './status'

export const dynamic = 'force-dynamic'

type PageProps = { searchParams: Promise<{ today?: string | string[] }> }

export default async function Page({ searchParams }: PageProps) {
  const { today } = await searchParams
  const now = resolveNow(typeof today === 'string' ? today : null)

  const statuses: Record<string, Status> = {}
  for (const e of [lead, ...events]) statuses[e.id] = eventStatus(e, now)
  const upcomingDates = datesToKnow.filter(d => !dayHasPassed(d.date, now))

  const itemList = [lead, ...news, ...events]
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.swag.gg' },
        { '@type': 'ListItem', position: 2, name: 'News and Events', item: `${SITE_URL}/` },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Gaming News and Events',
      numberOfItems: itemList.length,
      itemListElement: itemList.map((item, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: item.title,
        url: `${SITE_URL}/#${item.id}`,
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map(f => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ]

  return (
    <>
      {schema.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <NewsAndEvents games={gamesInContent()} statuses={statuses} upcomingDates={upcomingDates} />
    </>
  )
}
