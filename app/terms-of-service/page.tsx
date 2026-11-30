import type { Metadata } from 'next'
import LegalPage from '@/components/LegalPage'
import { termsSections } from '@/content/legal'

const url = 'https://www.rolloffdumpsterfinder.com/terms-of-service'
const description =
  'The terms for using Rolloff Dumpster Finder, an independent directory and referral platform for roll-off dumpster rentals.'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description,
  alternates: { canonical: url },
  openGraph: {
    title: 'Terms of Service | Rolloff Dumpster Finder',
    description,
    url,
    siteName: 'Rolloff Dumpster Finder',
    type: 'website',
    images: [
      {
        url: 'https://www.rolloffdumpsterfinder.com/home-page-images/hero-dumpster-construction.png',
        width: 1672,
        height: 941,
        alt: 'Rolloff Dumpster Finder',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Terms of Service | Rolloff Dumpster Finder',
    description,
    images: ['https://www.rolloffdumpsterfinder.com/home-page-images/hero-dumpster-construction.png'],
  },
}

export default function TermsOfServicePage() {
  return (
    <LegalPage
      title="Terms of Service"
      path="/terms-of-service"
      summary="Short version: we are a directory and referral platform, not a rental company. Rental providers are independent businesses that set their own prices and terms, and your rental agreement is with them."
      sections={termsSections}
      related={{ label: 'Privacy Policy', href: '/privacy-policy' }}
    />
  )
}
