import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { GoogleTagManagerNoScript, GoogleTagManagerScript } from '@/components/GoogleTagManager'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'optional' })

export const metadata: Metadata = {
  title: {
    template: '%s | Rolloff Dumpster Finder',
    default: 'Rolloff Dumpster Finder',
  },
  description:
    'Find and book roll-off dumpster rentals for residential cleanouts, construction projects, and commercial waste removal.',
  metadataBase: new URL('https://www.rolloffdumpsterfinder.com'),
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-white text-charcoal antialiased">
        <GoogleTagManagerNoScript />
        <Header />
        <main>{children}</main>
        <Footer />
        <GoogleTagManagerScript />
      </body>
    </html>
  )
}
