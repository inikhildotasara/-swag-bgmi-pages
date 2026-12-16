import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'BGMI Cryoveil Witch Gold Spin: Date, Items, Groza | Swag',
  description: 'Cryoveil Witch Gold Spin runs from 18 December in BGMI. See every item, the upgradable Groza skin, how the spin works and how to plan your UC.',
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
                  "name": "News and Events",
                  "item": "https://bgmi-events.apps.grok.bot/"
                },
                {
                  "@type": "ListItem",
                  "position": 3,
                  "name": "Cryoveil Witch Gold Spin"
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
              "@type": "Article",
              "headline": "BGMI Cryoveil Witch Gold Spin: Date, Items, Groza Skin and UC Guide",
              "description": "Cryoveil Witch Gold Spin runs from 18 December in BGMI. See every item, the upgradable Groza skin, how the spin works and how to plan your UC.",
              "datePublished": "2026-12-18",
              "dateModified": "2026-12-18",
              "author": {
                "@type": "Organization",
                "name": "Swag",
                "url": "https://www.swag.gg"
              },
              "publisher": {
                "@type": "Organization",
                "name": "Swag",
                "url": "https://www.swag.gg"
              }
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
                  "name": "When does the Cryoveil Witch Gold Spin start in BGMI?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "It starts on 18 December 2026 at 5:30 AM IST."
                  }
                },
                {
                  "@type": "Question",
                  "name": "When does it end?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "It ends on 26 January 2027."
                  }
                },
                {
                  "@type": "Question",
                  "name": "Cryoveil Witch Gold Spin kab aayega?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yeh Gold Spin BGMI mein 18 December 2026 se 26 January 2027 tak hai."
                  }
                },
                {
                  "@type": "Question",
                  "name": "What is the main reward?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "The Cryoveil Witch Set, along with an upgradable Groza skin."
                  }
                },
                {
                  "@type": "Question",
                  "name": "How much UC does it cost?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "BGMI's pre-order screen listed 10 draws at a regular price of 540 UC. Check the event page in BGMI for the current price."
                  }
                },
                {
                  "@type": "Question",
                  "name": "What does the Cryoveil Witch look like?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "She is an ice sorceress with silver-blue hair, an ice crown, a flowing blue gown and an arm made of glowing ice."
                  }
                },
                {
                  "@type": "Question",
                  "name": "Does the Cryoveil Witch Set make you stronger?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "No. It is cosmetic only."
                  }
                },
                {
                  "@type": "Question",
                  "name": "Where can I find the Groza in a match?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Look for it in airdrops."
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
