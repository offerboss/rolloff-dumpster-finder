import type { Metadata } from 'next'
import Link from 'next/link'
import RDFLeadSurvey from '@/components/RDFLeadSurvey'

const url = 'https://www.rolloffdumpsterfinder.com/get-quote'
const title = 'Get a Free Dumpster Rental Quote'
const description =
  'Tell us about your project and we will help connect you with a local roll-off dumpster rental provider serving your area. Free, and no obligation to rent.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    title: `${title} | Rolloff Dumpster Finder`,
    description,
    url,
    siteName: 'Rolloff Dumpster Finder',
    type: 'website',
    images: [
      {
        url: 'https://www.rolloffdumpsterfinder.com/home-page-images/hero-dumpster-construction.png',
        width: 1672,
        height: 941,
        alt: 'Roll-off dumpster rental quote',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${title} | Rolloff Dumpster Finder`,
    description,
    images: ['https://www.rolloffdumpsterfinder.com/home-page-images/hero-dumpster-construction.png'],
  },
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.rolloffdumpsterfinder.com' },
    { '@type': 'ListItem', position: 2, name: title, item: url },
  ],
}

export default function GetQuotePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <div className="bg-gray-50 border-b border-gray-200 px-6 py-3">
        <nav aria-label="Breadcrumb" className="max-w-[800px] mx-auto">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-gray-500">
            <li><Link href="/" className="hover:text-charcoal transition-colors">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li className="text-charcoal font-medium">{title}</li>
          </ol>
        </nav>
      </div>

      <section className="bg-white px-6 sm:px-8 pt-14 pb-16">
        <div className="max-w-[800px] mx-auto">
          <div className="w-10 h-[3px] bg-orange rounded-sm mb-5" />
          <h1 className="text-[clamp(28px,4vw,40px)] font-extrabold text-charcoal tracking-tight leading-[1.1] mb-4">
            {title}
          </h1>
          <p className="text-[16px] text-[#444F5A] leading-[1.75] mb-10 max-w-[640px]">
            Answer a few questions about the job. We pass your request to rental companies that serve
            your area, and they get back to you with pricing. There is no obligation to rent.
          </p>
          <RDFLeadSurvey
            headline="Tell us about your project"
            description="What you are hauling, where the job is, and how long you need the dumpster."
            placement="get_quote_page"
            sourcePage="/get-quote"
            sourceTitle={title}
            sourcePageFromQuery
            anchorId="get-quote"
          />
          <p className="mt-10 text-[14px] text-[#6B7280] leading-[1.7]">
            Not sure what size you need? The{' '}
            <Link href="/resources/how-to-choose-the-right-dumpster-size" className="text-orange underline underline-offset-2 hover:no-underline">
              dumpster size guide
            </Link>{' '}
            covers it, and the{' '}
            <Link href="/resources/what-does-a-dumpster-rental-cost" className="text-orange underline underline-offset-2 hover:no-underline">
              cost guide
            </Link>{' '}
            explains what goes into a quote.
          </p>
        </div>
      </section>
    </>
  )
}
