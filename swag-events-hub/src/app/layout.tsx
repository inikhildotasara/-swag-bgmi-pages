import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'BGMI Events: Live, Upcoming and Past | Swag',
  description: 'Track all BGMI events including Gold Spin, collabs, and tournaments. Buy UC from Swag, official BGMI UC partner.',
  robots: 'noindex',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              "itemListElement": [
                {
                  "@type": "ListItem",
                  "position": 1,
                  "name": "Home",
                  "item": "https://www.swag.gg"
                },
                {
                  "@type": "ListItem",
                  "position": 2,
                  "name": "BGMI",
                  "item": "https://www.swag.gg/gift-cards/bgmi"
                },
                {
                  "@type": "ListItem",
                  "position": 3,
                  "name": "Events"
                }
              ]
            })
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ItemList",
              "itemListElement": [
                {
                  "@type": "ListItem",
                  "position": 1,
                  "name": "Samay Raina Collab",
                  "description": "BGMI collaboration event with Samay Raina, 9 December 2026 to 18 January 2027"
                },
                {
                  "@type": "ListItem",
                  "position": 2,
                  "name": "Greatwolf Fenrir Gold Spin",
                  "description": "BGMI Gold Spin event, live since 25 November 2026"
                },
                {
                  "@type": "ListItem",
                  "position": 3,
                  "name": "Cryoveil Witch Gold Spin",
                  "description": "BGMI Gold Spin event starting 18 December 2026"
                },
                {
                  "@type": "ListItem",
                  "position": 4,
                  "name": "Snow Festival",
                  "description": "BGMI Snow Festival event starting 17 December 2026"
                },
                {
                  "@type": "ListItem",
                  "position": 5,
                  "name": "UC UP",
                  "description": "BGMI UC bonus event, dates coming soon"
                }
              ]
            })
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": [
                {
                  "@type": "Question",
                  "name": "How do I find current BGMI events?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Check this events hub for a list of live, upcoming, and past BGMI events. We update it regularly with new events."
                  }
                },
                {
                  "@type": "Question",
                  "name": "What is Swag Missions?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Swag Missions are free challenges where you can win UC and other rewards by completing tasks in BGMI."
                  }
                },
                {
                  "@type": "Question",
                  "name": "Where can I buy BGMI UC?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "You can buy BGMI UC from Swag at swag.gg. Enter your BGMI User ID, choose a pack, and pay. No password needed."
                  }
                },
                {
                  "@type": "Question",
                  "name": "Are past events still available?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "No, past events have ended and are no longer available to participate in. Check the upcoming events section for future opportunities."
                  }
                }
              ]
            })
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
