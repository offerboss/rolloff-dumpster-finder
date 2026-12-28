import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { cityLocations } from '@/content/locations'
import { allProviders } from '@/content/providers'
import PreferredPartnerCard from '@/components/PreferredPartnerCard'
import PartnerBanner from '@/components/PartnerBanner'
import RDFLeadSurvey from '@/components/RDFLeadSurvey'
import CitySection from '@/components/CitySection'
import { CONTENT_CONTAINER } from '@/lib/layout'
import { quoteHref } from '@/lib/quote-link'
import { isTexasRegionPublished, texasRegionForCity, texasRegionHref } from '@/content/texas-regions'

const providerDirectoryByState: Record<string, string> = {
  CO: '/providers/colorado',
  AZ: '/providers/arizona',
  UT: '/providers/utah',
  OK: '/providers/oklahoma',
  WY: '/providers/wyoming',
  TX: '/providers/texas',
}

// Major Texas metro guides, cross-linked from every Texas city page.
const texasMetroGuides = [
  { label: 'Dallas', slug: 'dallas-tx-dumpster-rental' },
  { label: 'Houston', slug: 'houston-tx-dumpster-rental' },
  { label: 'Austin', slug: 'austin-tx-dumpster-rental' },
  { label: 'San Antonio', slug: 'san-antonio-tx-dumpster-rental' },
  { label: 'Fort Worth', slug: 'fort-worth-tx-dumpster-rental' },
]

type Props = { params: Promise<{ slug: string }> }

// Shared type and element styles for the city page column.
const bodyText = 'text-[16px] text-[#444F5A] leading-[1.75]'
const bodyTextDark = 'text-[16px] text-white/70 leading-[1.75]'
const linkClasses = 'text-orange underline underline-offset-2 hover:no-underline'
const imageClasses = 'block w-full h-auto rounded-xl'
const sectionCtaClasses =
  'inline-block mt-8 bg-orange text-black font-bold text-[14px] px-7 py-[13px] rounded-full hover:opacity-90 transition-opacity'
const chipClasses =
  'inline-block bg-white border border-[#E0DEDA] text-charcoal text-[13px] font-medium px-3 py-[6px] rounded-sm'
const guideLinkClasses =
  'block h-full border border-[#E0DEDA] rounded-sm px-4 py-3 text-[14px] font-semibold text-charcoal hover:border-orange hover:text-orange transition-colors'

export async function generateStaticParams() {
  return cityLocations.map((city) => ({ slug: city.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const city = cityLocations.find((c) => c.slug === slug)
  if (!city) return {}
  return {
    title: city.metaTitle,
    description: city.metaDescription,
    keywords: [city.primaryKeyword, ...city.secondaryKeywords],
    alternates: {
      canonical: `https://www.rolloffdumpsterfinder.com/locations/${city.slug}`,
    },
    openGraph: {
      title: city.metaTitle,
      description: city.metaDescription,
      url: `https://www.rolloffdumpsterfinder.com/locations/${city.slug}`,
      siteName: 'Rolloff Dumpster Finder',
      type: 'website',
      images: [
        {
          url: 'https://www.rolloffdumpsterfinder.com/home-page-images/hero-dumpster-construction.png',
          width: 1672,
          height: 941,
          alt: 'Roll-off dumpster rental',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: city.metaTitle,
      description: city.metaDescription,
      images: ['https://www.rolloffdumpsterfinder.com/home-page-images/hero-dumpster-construction.png'],
    },
  }
}

// ─── Page component ───────────────────────────────────────────

export default async function CityPage({ params }: Props) {
  const { slug } = await params
  const city = cityLocations.find((c) => c.slug === slug)
  if (!city) notFound()

  const preferredPartner = allProviders.find(
    (p) => p.featured && p.featuredCitySlugs?.includes(city.slug),
  )
  const bannerPartner = allProviders.find(
    (p) => p.featured && p.website && p.banner?.citySlugs.includes(city.slug),
  )
  const hasBanner = Boolean(bannerPartner?.banner && bannerPartner.website)
  // Every city page embeds the GHL survey unless its entry sets leadSurvey: false;
  // quote CTAs then point to it (#get-quote), otherwise to the /get-quote page.
  const hasSurvey = city.leadSurvey !== false
  const offPageQuoteHref = quoteHref(`/locations/${city.slug}`)

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.rolloffdumpsterfinder.com' },
      { '@type': 'ListItem', position: 2, name: 'Locations', item: 'https://www.rolloffdumpsterfinder.com/locations' },
      {
        '@type': 'ListItem',
        position: 3,
        name: `${city.cityName}, ${city.stateAbbr}`,
        item: `https://www.rolloffdumpsterfinder.com/locations/${city.slug}`,
      },
    ],
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: city.faq.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  }

  // Nearby-city chips link only to a page in the same state, or to the state named
  // in a "City, ST" entry, so shared names (Sheridan, Riverton, Frederick) never cross states.
  const findCitySlug = (nearby: string) => {
    const [name, st] = nearby.split(',').map((part) => part.trim())
    const wantState = st || city.stateAbbr
    return cityLocations.find((c) => c.cityName === name && c.stateAbbr === wantState)?.slug
  }

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `Roll-Off Dumpster Rental in ${city.cityName}, ${city.stateAbbr}`,
    serviceType: 'Roll-Off Dumpster Rental',
    provider: {
      '@type': 'Organization',
      name: 'Rolloff Dumpster Finder',
      url: 'https://www.rolloffdumpsterfinder.com',
    },
    areaServed: {
      '@type': 'City',
      name: city.cityName,
      containedInPlace: { '@type': 'State', name: city.stateName },
    },
    url: `https://www.rolloffdumpsterfinder.com/locations/${city.slug}`,
    description: city.metaDescription,
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />

      {/* ── Breadcrumb ─────────────────────────────────────── */}
      <div className="bg-gray-50 border-b border-gray-200 py-3">
        <nav aria-label="Breadcrumb" className={CONTENT_CONTAINER}>
          <ol className="flex flex-wrap items-center gap-2 text-sm text-gray-500">
            <li><a href="https://www.rolloffdumpsterfinder.com/" className="hover:text-charcoal transition-colors">Home</a></li>
            <li aria-hidden="true">/</li>
            <li><Link href="/locations" className="hover:text-charcoal transition-colors">Locations</Link></li>
            <li aria-hidden="true">/</li>
            <li className="text-charcoal font-medium">{city.cityName}, {city.stateAbbr}</li>
          </ol>
        </nav>
      </div>

      {/* ── 1. Hero ────────────────────────────────────────── */}
      <section className="relative bg-[#1A2530] py-16 sm:py-20 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg, transparent, transparent 39px, rgba(255,255,255,.025) 40px), repeating-linear-gradient(90deg, transparent, transparent 39px, rgba(255,255,255,.025) 40px)',
          }}
        />
        <div className={`${CONTENT_CONTAINER} relative z-10`}>
          <div className="w-11 h-1 bg-orange rounded-sm mb-6" />
          <h1 className="text-[32px] sm:text-[40px] md:text-[46px] font-extrabold text-white leading-[1.1] tracking-tight mb-5">
            {city.heroH1}
          </h1>
          <p className="text-[17px] text-white/[.68] leading-[1.7] mb-8">
            {city.heroSubheadline}
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href={hasSurvey ? '#get-quote' : '#cost-guide'}
              className="inline-block bg-orange text-black font-bold text-[15px] px-7 py-4 rounded-full hover:opacity-90 transition-opacity"
            >
              {hasSurvey ? 'Get a Free Dumpster Rental Quote' : 'Get Dumpster Rental Pricing'}
            </a>
            <a
              href="#dumpster-sizes"
              className="inline-block border border-white/30 text-white font-semibold text-[15px] px-7 py-4 rounded-full hover:border-white/60 hover:bg-white/[.05] transition-all"
            >
              View Dumpster Sizes
            </a>
          </div>
        </div>
      </section>

      {/* ── 1b. Hero Image (city-specific, when provided) ── */}
      {city.heroImage && (
        <section className="bg-white pt-10 sm:pt-12">
          <div className={CONTENT_CONTAINER}>
            <img
              src={city.heroImage.src}
              alt={city.heroImage.alt}
              width={1920}
              height={1080}
              className={imageClasses}
              loading="eager"
            />
          </div>
        </section>
      )}

      {/* ── 2. Intro ───────────────────────────────────────── */}
      <CitySection title={<>Roll Off Dumpster Rental in {city.cityName}: What to Know</>} divider="bottom">
        <div className="space-y-5">
          {city.introParagraphs.map((para, i) => (
            <p key={i} className={bodyText}>
              {para}
            </p>
          ))}
        </div>
        {!hasBanner && (
          <img
            src="/home-page-images/roll-off-dumpster-rental-residential-cleanout.png"
            alt={`Roll-off dumpster rental for a home cleanout in ${city.cityName}, ${city.stateAbbr}`}
            width={1448}
            height={1086}
            loading="lazy"
            className={`${imageClasses} mt-10`}
          />
        )}
      </CitySection>

      {/* ── 2b. Preferred partner banner (paid placement; takes the intro image slot) ── */}
      {hasBanner && (
        <PartnerBanner
          provider={{ ...bannerPartner!, banner: bannerPartner!.banner!, website: bannerPartner!.website! }}
          cityName={city.cityName}
          pageSlug={city.slug}
        />
      )}

      {/* ── 3. Cost (short link to the shared cost guide; local permit note only) ── */}
      <CitySection id="cost-guide" tone="sand" title={<>Dumpster rental cost in {city.cityName}</>}>
        <p className={bodyText}>
          The{' '}
          <Link href="/resources/what-does-a-dumpster-rental-cost" className={linkClasses}>
            dumpster rental cost guide
          </Link>{' '}
          explains what goes into a quote and what to compare between providers.
          {city.pricingPlacementNote ? <> {city.pricingPlacementNote}</> : null}
        </p>
        {hasSurvey ? (
          <a href="#get-quote" className={sectionCtaClasses}>
            Get a {city.cityName} Dumpster Quote
          </a>
        ) : (
          <a href={offPageQuoteHref} className={sectionCtaClasses}>
            Get a {city.cityName} Dumpster Quote
          </a>
        )}
      </CitySection>

      {/* ── 3a. Quote survey (first-party GHL lead capture, when enabled) ── */}
      {hasSurvey && (
        <CitySection id="get-quote" divider="bottom" className="scroll-mt-[140px] sm:scroll-mt-[180px]">
          <RDFLeadSurvey
            headline={`Get a Free Dumpster Rental Quote in ${city.cityName}, ${city.stateAbbr}`}
            description="Tell us about your project and we'll help connect you with a local dumpster rental provider serving your area."
            placement="city_page"
            sourcePage={`/locations/${city.slug}`}
            sourceTitle={`Dumpster Rental in ${city.cityName}, ${city.stateAbbr}`}
          />
        </CitySection>
      )}

      {/* ── 3b. Preferred partner (paid placement, when one covers this city) ── */}
      {preferredPartner && preferredPartner.id !== bannerPartner?.id && (
        <PreferredPartnerCard
          provider={preferredPartner}
          cityName={city.cityName}
          placement={`city-${city.slug}`}
          directoryHref={providerDirectoryByState[city.stateAbbr] ?? '/providers'}
        />
      )}

      {/* ── 4. Size Guide (short link to the shared size guide) ── */}
      <CitySection id="dumpster-sizes" tone="dark" title={<>Dumpster sizes for {city.cityName} projects</>}>
        <p className={bodyTextDark}>
          Providers serving {city.cityName} deliver the standard 10- to 40-yard roll-off containers.
          The{' '}
          <Link href="/resources/how-to-choose-the-right-dumpster-size" className={linkClasses}>
            dumpster size guide
          </Link>{' '}
          explains how those sizes compare and how to match one to a remodel, a roofing job, or a cleanout.
          {hasSurvey && (
            <>
              {' '}Not sure which size fits?{' '}
              <a href="#get-quote" className={linkClasses}>
                Tell us about the job in the quote form
              </a>
              .
            </>
          )}
        </p>
      </CitySection>

      {/* ── 5. Common Projects ─────────────────────────────── */}
      <CitySection title={<>Common {city.cityName} Dumpster Rental Projects</>} divider="bottom">
        <p className={bodyText}>
          From older neighborhood renovations to new construction debris, here are the project
          types we most commonly help {city.cityName}-area customers with.
        </p>
        <img
          src="/home-page-images/commercial-construction-dumpster.webp"
          alt={`Roll-off dumpster filled with drywall and lumber outside a renovation project in ${city.cityName}, ${city.stateAbbr}`}
          width={1448}
          height={1086}
          loading="lazy"
          className={`${imageClasses} mt-8`}
        />
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {city.projects.map((p) => (
            <div
              key={p.number}
              className="bg-[#F5F4F0] border border-[#E0DEDA] border-t-2 border-t-orange rounded-sm p-5"
            >
              <div className="text-[28px] font-extrabold text-orange leading-none mb-3 tracking-tight">
                {p.number}
              </div>
              <p className="text-[15px] font-bold text-charcoal leading-[1.35] mb-2">{p.name}</p>
              <p className="text-[14px] text-[#566070] leading-[1.65]">{p.description}</p>
            </div>
          ))}
        </div>
      </CitySection>

      {/* ── 6. Placement ───────────────────────────────────── */}
      <CitySection tone="sand" title={<>Dumpster Placement in {city.cityName}: Driveways, Alleys & Street Access</>}>
        <p className={`${bodyText} mb-7`}>
          {city.placementIntro}
        </p>
        <ul className="space-y-4">
          {city.placementNotes.map((note, i) => (
            <li key={i} className="flex items-start gap-4">
              <span className="shrink-0 w-6 h-6 rounded-full bg-orange/[.12] text-orange text-[11px] font-bold flex items-center justify-center mt-[3px]">
                {i + 1}
              </span>
              <p className={bodyText}>{note}</p>
            </li>
          ))}
        </ul>
      </CitySection>

      {/* ── 6b. Intro image, relocated here on pages where a partner banner takes its slot ── */}
      {hasBanner && (
        <section className="bg-white pt-14 sm:pt-16">
          <div className={CONTENT_CONTAINER}>
            <img
              src="/home-page-images/roll-off-dumpster-rental-residential-cleanout.png"
              alt={`Roll-off dumpster rental for a home cleanout in ${city.cityName}, ${city.stateAbbr}`}
              width={1448}
              height={1086}
              loading="lazy"
              className={imageClasses}
            />
          </div>
        </section>
      )}

      {/* ── 7. What Can / Cannot Go In ─────────────────────── */}
      <CitySection title={<>What can go in a dumpster in {city.cityName}</>} divider={hasBanner ? 'bottom' : 'both'}>
        <p className={bodyText}>
          Accepted and restricted items in {city.cityName} depend on the provider and the disposal
          facility that will take the load. Confirm anything unusual with the rental company before
          loading, and use our guide to{' '}
          <Link href="/resources/what-can-you-put-in-a-roll-off-dumpster" className={linkClasses}>
            what can go in a roll-off dumpster
          </Link>{' '}
          for the accepted and prohibited lists.
        </p>
      </CitySection>

      {/* ── 7b. City planning guides (when provided) ───────── */}
      {city.localGuides && city.localGuides.length > 0 && (
        <CitySection title={<>{city.cityName} planning guides</>} divider="bottom">
          <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {city.localGuides.map((guide) => (
              <li key={guide.href}>
                {guide.external ? (
                  <a
                    href={guide.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={guideLinkClasses}
                  >
                    {guide.label}
                  </a>
                ) : (
                  <Link href={guide.href} className={guideLinkClasses}>
                    {guide.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </CitySection>
      )}

      {/* ── 8. Neighborhoods & Service Area ───────────────── */}
      <CitySection tone="sand" title={<>{city.cityName} Neighborhoods & Surrounding Areas</>}>
        <p className={`${bodyText} mb-10`}>
          Rolloff Dumpster Finder helps customers across {city.cityName} neighborhoods and the
          surrounding metro area. Availability may vary by delivery location.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[.12em] text-orange mb-4">
              {city.cityName} Neighborhoods
            </p>
            <div className="flex flex-wrap gap-2">
              {city.neighborhoods.map((hood) => (
                <span key={hood} className={chipClasses}>
                  {hood}
                </span>
              ))}
            </div>
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[.12em] text-orange mb-4">
              Nearby Cities & Suburbs
            </p>
            <div className="flex flex-wrap gap-2">
              {city.nearbyCities.map((nearby) => {
                const matchedSlug = findCitySlug(nearby)
                return matchedSlug ? (
                  <Link
                    key={nearby}
                    href={`/locations/${matchedSlug}`}
                    className={`${chipClasses} hover:border-orange hover:text-orange transition-colors`}
                  >
                    {nearby}
                  </Link>
                ) : (
                  <span key={nearby} className={chipClasses}>
                    {nearby}
                  </span>
                )
              })}
            </div>
          </div>
        </div>
        <p className="mt-10 text-[15px] text-[#444F5A] leading-[1.7]">
          {(() => {
            const stateMap: Record<string, { label: string; href: string }> = {
              AZ: { label: 'Arizona', href: '/locations/arizona' },
              UT: { label: 'Utah', href: '/locations/utah' },
              TX: { label: 'Texas', href: '/locations/texas' },
              WY: { label: 'Wyoming', href: '/locations/wyoming' },
              OK: { label: 'Oklahoma', href: '/locations/oklahoma' },
              CO: { label: 'Colorado', href: '/locations/colorado' },
            }
            const s = stateMap[city.stateAbbr] ?? stateMap['CO']
            // Texas cities link to their regional hub only when that region is published.
            const txRegion = city.stateAbbr === 'TX' ? texasRegionForCity(city.slug) : undefined
            const region = txRegion && isTexasRegionPublished(txRegion.id) ? txRegion : undefined
            return (
              <>
                {region && (
                  <>
                    {city.cityName} is part of the{' '}
                    <Link href={texasRegionHref(region)} className={linkClasses}>
                      {region.name} dumpster rental directory
                    </Link>
                    , which lists local roll-off companies by region.{' '}
                  </>
                )}
                Looking for other {s.label} cities?{' '}
                <Link href={s.href} className={linkClasses}>
                  Browse all {s.label} dumpster rental locations
                </Link>
                .
                {city.stateAbbr === 'TX' && (
                  <>
                    {' '}Major Texas metro guides:{' '}
                    {texasMetroGuides
                      .filter((g) => g.slug !== city.slug)
                      .map((g, i, arr) => (
                        <span key={g.slug}>
                          <Link href={`/locations/${g.slug}`} className={linkClasses}>
                            {g.label}
                          </Link>
                          {i < arr.length - 1 ? ', ' : '.'}
                        </span>
                      ))}
                  </>
                )}
              </>
            )
          })()}
        </p>
      </CitySection>

      {/* ── 9. Rental Process ──────────────────────────────── */}
      <CitySection tone="dark" title={<>How dumpster rental works in {city.cityName}</>}>
        <p className={bodyTextDark}>
          A {city.cityName} rental typically starts with a quote and a delivery appointment, then a
          loading period and a pickup. Our guide to{' '}
          <Link href="/resources/how-to-choose-a-dumpster-rental-company" className={linkClasses}>
            choosing a dumpster rental company
          </Link>{' '}
          covers what to compare on the quote, and{' '}
          <Link href="/resources/how-long-can-you-keep-a-rental-dumpster" className={linkClasses}>
            how long you can keep a rental dumpster
          </Link>{' '}
          covers the rental window and extensions.
          {hasSurvey && (
            <>
              {' '}Ready to book?{' '}
              <a href="#get-quote" className={linkClasses}>
                Request a free {city.cityName} quote
              </a>
              .
            </>
          )}
        </p>
      </CitySection>

      {/* ── 10. Video (city-specific, when provided) ───────── */}
      {city.youtubeVideoId && (
        <CitySection title={<>Roll Off Dumpster Rentals in {city.cityName}, {city.stateAbbr}</>} divider="both">
          <p className={`${bodyText} mb-8`}>
            Watch to learn how to choose the right dumpster size for cleanouts, roofing
            tear-offs, remodeling, and construction projects in the {city.cityName} area.
          </p>
          <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${city.youtubeVideoId}`}
              title={`Roll off dumpster rentals in ${city.cityName}, ${city.stateName} — video guide`}
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              loading="lazy"
              className="absolute inset-0 w-full h-full rounded-xl"
            />
          </div>
        </CitySection>
      )}

      {/* ── 11. FAQ ────────────────────────────────────────── */}
      <CitySection id="faq" title={<>{city.cityName} Dumpster Rental — Frequently Asked Questions</>} divider="bottom">
        <dl className="mt-8 space-y-4">
          {city.faq.map((item, i) => (
            <div key={i} className="border border-[#E8E4DE] rounded-md overflow-hidden">
              <dt className="bg-[#F9F8F6] px-5 sm:px-6 py-4 font-semibold text-charcoal text-[16px] leading-[1.45]">
                {item.question}
              </dt>
              <dd className="px-5 sm:px-6 py-4 text-[15px] text-[#444F5A] leading-[1.75]">
                {item.answer}
              </dd>
            </div>
          ))}
        </dl>
      </CitySection>

      {/* ── 12. Final CTA ──────────────────────────────────── */}
      <section className="relative bg-[#1A2530] py-16 sm:py-20 overflow-hidden text-center">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg, transparent, transparent 39px, rgba(255,255,255,.025) 40px), repeating-linear-gradient(90deg, transparent, transparent 39px, rgba(255,255,255,.025) 40px)',
          }}
        />
        <div className={`${CONTENT_CONTAINER} relative z-10`}>
          <div className="w-11 h-1 bg-orange rounded-sm mx-auto mb-6" />
          <h2 className="text-[28px] sm:text-[36px] font-extrabold text-white tracking-tight leading-[1.15] mb-5">
            Need a Roll Off Dumpster in {city.cityName}?
          </h2>
          <p className="max-w-[640px] mx-auto text-[16px] text-white/[.68] leading-[1.75] mb-8">
            Cleaning out a home, remodeling a kitchen, tearing off a roof, or
            managing construction debris? Rolloff Dumpster Finder can help you find roll off
            dumpster options in the {city.cityName} area.{' '}
            <Link href="/resources/how-to-choose-a-dumpster-rental-company" className="text-orange/80 underline underline-offset-2 hover:text-orange hover:no-underline transition-colors">
              Tips on choosing the right rental company
            </Link>
            .
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {hasSurvey ? (
              <a
                href="#get-quote"
                className="inline-block bg-orange text-black font-bold text-[15px] px-8 py-4 rounded-full hover:opacity-90 transition-opacity"
              >
                Get a Free Dumpster Rental Quote
              </a>
            ) : (
              <a
                href={offPageQuoteHref}
                className="inline-block bg-orange text-black font-bold text-[15px] px-8 py-4 rounded-full hover:opacity-90 transition-opacity"
              >
                Get Dumpster Rental Pricing
              </a>
            )}
            <Link
              href="/resources"
              className="inline-block border border-white/30 text-white font-semibold text-[15px] px-8 py-4 rounded-full hover:border-white/60 hover:bg-white/[.05] transition-all"
            >
              Browse Resources
            </Link>
          </div>
          <p className="mt-8 text-[13px] text-white/[.4]">
            Availability may vary. Pricing depends on debris type, weight, rental period, and
            delivery location.
          </p>
        </div>
      </section>
    </>
  )
}
