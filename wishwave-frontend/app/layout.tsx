// ============================================================
// WishWave.pk — Root Layout
// ============================================================

import type { Metadata } from 'next'
import { Playfair_Display, DM_Sans } from 'next/font/google'
import { Toaster } from 'react-hot-toast'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'WishWave.pk — Birthday surprises that touch the heart',
  description: "Pakistan's first AI-powered personalized birthday surprise platform. Create magical birthday wishes with AI poems, photo slideshows, music, and midnight surprises.",
  keywords: 'birthday, wish, surprise, Pakistan, AI, poem, WhatsApp, gift',
  openGraph: {
    title: 'WishWave.pk — Birthday surprises that touch the heart',
    description: 'Create magical AI-powered birthday wishes for your loved ones',
    url: 'https://wishwave.pk',
    siteName: 'WishWave.pk',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'WishWave.pk',
    description: 'Birthday surprises that touch the heart',
    images: ['/og-image.png'],
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'https://wishwave.pk'),
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <body>
        {/* Toast notifications */}
        <Toaster
          position="bottom-center"
          toastOptions={{
            duration: 3000,
            style: {
              background: '#0F0F1F',
              color: '#fff',
              border: '1px solid rgba(124,77,255,0.3)',
              borderRadius: '12px',
              fontFamily: 'var(--font-dm-sans)',
            },
          }}
        />
        {children}
      </body>
    </html>
  )
}