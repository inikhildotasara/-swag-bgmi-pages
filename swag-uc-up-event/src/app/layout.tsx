import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'BGMI UC UP Event: 25 December Date, What to Spend On | Swag',
  description: 'BGMI UC UP runs from 25 December to 11 January. See how it works, every spin that ends during it, the items worth your UC and how to plan your top-up.',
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
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Work+Sans:wght@600;700&display=swap" />
      </head>
      <body>{children}</body>
    </html>
  )
}
