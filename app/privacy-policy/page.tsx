import type { Metadata } from 'next'
import LegalPage from '@/components/LegalPage'
import { privacySections } from '@/content/legal'

const url = 'https://www.rolloffdumpsterfinder.com/privacy-policy'
const description =
  'How Rolloff Dumpster Finder collects, uses, and shares the information you submit, including quote requests shared with rental providers.'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description,
  alternates: { canonical: url },
  openGraph: {
    title: 'Privacy Policy | Rolloff Dumpster Finder',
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
    title: 'Privacy Policy | Rolloff Dumpster Finder',
    description,
    images: ['https://www.rolloffdumpsterfinder.com/home-page-images/hero-dumpster-construction.png'],
  },
}

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      path="/privacy-policy"
      summary="Short version: when you submit a rental inquiry, you authorize us to share your contact details and project information with dumpster rental providers that serve your area so they can respond. We may receive compensation from those providers. Text message consent you give us stays with us. The details are below."
      sections={privacySections}
      related={{ label: 'Terms of Service', href: '/terms-of-service' }}
    />
  )
}
