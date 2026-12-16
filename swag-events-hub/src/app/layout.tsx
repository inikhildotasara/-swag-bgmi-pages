import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Gaming News and Events: BGMI, VALORANT and More | Swag',
  description: 'The latest gaming news and live events in one place: BGMI, BGMI Air, VALORANT, League of Legends and Real Cricket, with dates and details.',
  robots: { index: false, follow: false },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#141314',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
