import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'BGMI Gold Spin: Cryoveil Witch Set | Swag',
  description: 'Get the Cryoveil Witch Ultimate Set in BGMI Gold Spin starting 18 December 2026. Buy UC from Swag, official BGMI UC partner.',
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
                  "name": "Events",
                  "item": "https://www.swag.gg/bgmi/events"
                },
                {
                  "@type": "ListItem",
                  "position": 4,
                  "name": "Gold Spin"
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
                  "name": "What is BGMI Gold Spin?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "BGMI Gold Spin is a limited-time lucky spin event where you can win exclusive items like skins, outfits, and weapon upgrades by spending UC."
                  }
                },
                {
                  "@type": "Question",
                  "name": "How do I top up UC for Gold Spin?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Enter your BGMI User ID on Swag, choose a UC pack, pay, and UC is credited to your account. No BGMI password or OTP needed."
                  }
                },
                {
                  "@type": "Question",
                  "name": "When does the Cryoveil Witch Gold Spin start?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "The Cryoveil Witch Gold Spin event starts on 18 December 2026 in BGMI version 4.7."
                  }
                },
                {
                  "@type": "Question",
                  "name": "Kya Swag se UC lene mein password dena padta hai?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Nahi, sirf apna BGMI User ID dena hota hai. Password ya OTP ki zaroorat nahi hai."
                  }
                },
                {
                  "@type": "Question",
                  "name": "What items can I get in the Cryoveil Witch Gold Spin?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "You can get the Cryoveil Witch Set, Cryoveil Witch Cover, upgradable Groza skin, Rimeflow Squid Glider, Backpack, Grenade, and Molotov Cocktail skins."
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
