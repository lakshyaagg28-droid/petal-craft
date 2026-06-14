import type { Metadata, Viewport } from 'next'
import { Playfair_Display, DM_Sans, Dancing_Script, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { AppProviders } from './providers'
import { Header } from '@/components/layout/Header'
import { MobileNav } from '@/components/layout/MobileNav'
import { WhatsAppFAB } from '@/components/common/WhatsAppFAB'

// Load fonts
const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
})

const dancingScript = Dancing_Script({
  subsets: ['latin'],
  variable: '--font-dancing-script',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
})

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
}

export const metadata: Metadata = {
  title: 'Petal & Craft | Premium Handmade Floral Gifting Platform',
  description: 'Soft, luxurious crochet and pipe cleaner bouquets handcrafted with love. Perfect gifts for birthdays, anniversaries, and milestones.',
  keywords: ['crochet bouquet', 'handmade flower bouquet', 'birthday gift', 'flower delivery India'],
  openGraph: {
    title: 'Petal & Craft | Premium Handmade Floral Gifting',
    description: 'Flowers that found their forever homes. Gift a flower that lasts forever.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${dmSans.variable} ${dancingScript.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-text-dark font-body">
        <AppProviders>
          <Header />
          <main className="flex-grow pt-24 sm:pt-28">
            {children}
          </main>
          <WhatsAppFAB />
          <MobileNav />
        </AppProviders>
      </body>
    </html>
  )
}
