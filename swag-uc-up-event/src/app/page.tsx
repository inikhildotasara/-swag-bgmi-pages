import UcUpPage from './UcUpPage'
import { resolveNow, ucUpStatus, faqsFor, CANONICAL_URL, NEWS_URL } from './content'

export const dynamic = 'force-dynamic'

type PageProps = { searchParams: Promise<{ today?: string | string[] }> }

export default async function Page({ searchParams }: PageProps) {
  const { today } = await searchParams
  const now = resolveNow(typeof today === 'string' ? today : null)
  const faqs = faqsFor(ucUpStatus(now))

  const swag = { '@type': 'Organization', name: 'Swag', url: 'https://www.swag.gg/' }
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: 'BGMI UC UP Event: 25 December Date, How It Works and What to Spend On',
      description: 'BGMI UC UP runs from 25 December to 11 January. See how it works, every spin that ends during it, the items worth your UC and how to plan your top-up.',
      datePublished: '2026-12-22',
      dateModified: '2026-12-22',
      mainEntityOfPage: CANONICAL_URL,
      author: swag,
      publisher: swag,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.swag.gg/' },
        { '@type': 'ListItem', position: 2, name: 'News and Events', item: NEWS_URL },
        { '@type': 'ListItem', position: 3, name: 'BGMI UC UP Event', item: CANONICAL_URL },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ]

  return (
    <>
      {schema.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <UcUpPage initialNow={now} />
    </>
  )
}
