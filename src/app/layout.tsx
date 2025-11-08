import type { Metadata } from 'next'
import { Inter, Playfair_Display, Great_Vibes } from 'next/font/google'
import './globals.css'
import { PromotionalBanner } from '@/components/PromotionalBanner'
import { Navbar } from '@/components/Navbar'
import { WhatsAppButton } from '@/components/WhatsAppButton'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const greatVibes = Great_Vibes({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-great-vibes',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Princesse Rabiaa - Boutique de chaussures et accessoires pour femmes',
  description:
    'Decouvrez notre collection exclusive de chaussures et accessoires pour femmes. Chaussures elegantes, sandales, talons et accessoires de mode feminins.',
  keywords:
    'chaussures femmes, sandales femmes, talons femmes, accessoires femmes, boutique femmes, mode feminine, chaussures elegantes',
  authors: [{ name: 'Princesse Rabiaa' }],
  creator: 'Princesse Rabiaa',
  publisher: 'Princesse Rabiaa',
  icons: {
    icon: '/picturs/logo2.jpg',
    shortcut: '/picturs/logo2.jpg',
    apple: '/picturs/logo2.jpg',
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://princesse-rabiaa.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Princesse Rabiaa - Boutique de chaussures et accessoires pour femmes',
    description:
      'Decouvrez notre collection exclusive de chaussures et accessoires pour femmes. Chaussures elegantes, sandales, talons et accessoires de mode feminins.',
    url: 'https://princesse-rabiaa.com',
    siteName: 'Princesse Rabiaa',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Princesse Rabiaa - Boutique de chaussures et accessoires pour femmes',
      },
    ],
    locale: 'fr_DZ',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Princesse Rabiaa - Boutique de chaussures et accessoires pour femmes',
    description:
      'Decouvrez notre collection exclusive de chaussures et accessoires pour femmes. Chaussures elegantes, sandales, talons et accessoires de mode feminins.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className={`${inter.variable} ${playfair.variable} ${greatVibes.variable}`}>
      <body
        className={`${inter.className} bg-gradient-elegant min-h-screen text-slate-900`}
      >
        <PromotionalBanner />
        <Navbar />
        <main className="pt-28 md:pt-32 pb-20">{children}</main>
        <footer 
          className="backdrop-blur-md border-t border-pink-600/20 text-pink-900 py-4"
          style={{
            background: 'linear-gradient(to right, #F9A8D4 0%, #FCE7F3 50%, #F9A8D4 100%)'
          }}
        >
          <div className="container mx-auto px-4 text-center">
            <p className="text-sm">
              Made by{' '}
              <a
                href="https://www.sitedz.store"
                target="_blank"
                rel="noopener noreferrer"
                className="text-pink-900 hover:text-pink-800 transition-colors underline"
              >
                www.sitedz.store
              </a>
            </p>
          </div>
        </footer>
        <WhatsAppButton />
      </body>
    </html>
  )
}
