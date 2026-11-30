import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { cityLocations } from '@/content/locations'
import { allProviders } from '@/content/providers'
import PreferredPartnerCard from '@/components/PreferredPartnerCard'
import PartnerBanner from '@/components/PartnerBanner'
import RDFLeadSurvey from '@/components/RDFLeadSurvey'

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
  // Pages with the embedded GHL survey send every quote CTA to it (#get-quote).
  const hasSurvey = Boolean(city.leadSurvey)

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
      <div className="bg-gray-50 border-b border-gray-200 px-6 py-3">
        <nav aria-label="Breadcrumb" className="max-w-[1200px] mx-auto">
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
      <section className="relative bg-[#1A2530] py-20 px-8 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg, transparent, transparent 39px, rgba(255,255,255,.025) 40px), repeating-linear-gradient(90deg, transparent, transparent 39px, rgba(255,255,255,.025) 40px)',
          }}
        />
        <div className="max-w-[1200px] mx-auto relative z-10">
          <div className="w-11 h-1 bg-orange rounded-sm mb-6" />
          <h1 className="text-[clamp(28px,5vw,52px)] font-extrabold text-white leading-[1.08] tracking-tight mb-5 max-w-[800px]">
            {city.heroH1}
          </h1>
          <p className="text-[17px] text-white/[.62] max-w-[620px] leading-[1.65] mb-8">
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
        <section className="bg-white py-8 md:py-10">
          <div className="max-w-[1200px] mx-auto px-8">
            <img
              src={city.heroImage.src}
              alt={city.heroImage.alt}
              width={1920}
              height={1080}
              className="block w-full h-auto rounded-2xl shadow-md"
              loading="eager"
            />
          </div>
        </section>
      )}

      {/* ── 2. Intro ───────────────────────────────────────── */}
      <section className="bg-white py-16 px-8 border-b border-[#E8E4DE]">
        <div className="max-w-[800px] mx-auto">
          <div className="w-10 h-[3px] bg-orange rounded-sm mb-5" />
          <h2 className="text-[clamp(22px,3vw,30px)] font-extrabold text-charcoal tracking-tight mb-8">
            Roll Off Dumpster Rental in {city.cityName}: What to Know
          </h2>
          <div className="space-y-5">
            {city.introParagraphs.map((para, i) => (
              <p key={i} className="text-[16px] text-[#444F5A] leading-[1.75]">
                {para}
              </p>
            ))}
          </div>
        </div>
        {!hasBanner && (
          <div className="max-w-[1200px] mx-auto mt-12 rounded-2xl overflow-hidden shadow-sm">
            <img
              src="/home-page-images/roll-off-dumpster-rental-residential-cleanout.png"
              alt={`Roll-off dumpster rental for a home cleanout in ${city.cityName}, ${city.stateAbbr}`}
              width={1448}
              height={1086}
              loading="lazy"
              className="w-full h-[260px] sm:h-[320px] object-cover"
            />
          </div>
        )}
      </section>

      {/* ── 2b. Preferred partner banner (paid placement; takes the intro image slot) ── */}
      {hasBanner && (
        <PartnerBanner
          provider={{ ...bannerPartner!, banner: bannerPartner!.banner!, website: bannerPartner!.website! }}
          cityName={city.cityName}
          pageSlug={city.slug}
        />
      )}

      {/* ── 3. Cost (short link to the shared cost guide; local permit note only) ── */}
      <section className="bg-[#F5F4F0] py-16 px-8" id="cost-guide">
        <div className="max-w-[1200px] mx-auto">
          <div className="w-10 h-[3px] bg-orange rounded-sm mb-5" />
          <h2 className="text-[clamp(22px,3vw,30px)] font-extrabold text-charcoal tracking-tight mb-3">
            Dumpster rental cost in {city.cityName}
          </h2>
          <p className="text-[15px] text-[#6B7280] max-w-[700px] leading-[1.65]">
            The{' '}
            <Link href="/resources/what-does-a-dumpster-rental-cost" className="text-orange underline underline-offset-2 hover:no-underline">
              dumpster rental cost guide
            </Link>{' '}
            explains what goes into a quote and what to compare between providers.
            {city.pricingPlacementNote ? <> {city.pricingPlacementNote}</> : null}
          </p>
          {hasSurvey ? (
            <a
              href="#get-quote"
              className="inline-block mt-8 bg-orange text-black font-bold text-[14px] px-7 py-[13px] rounded-full hover:opacity-90 transition-opacity"
            >
              Get a {city.cityName} Dumpster Quote
            </a>
          ) : (
            <a
              href="https://form.typeform.com/to/vgtrPHz6"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-8 bg-orange text-black font-bold text-[14px] px-7 py-[13px] rounded-full hover:opacity-90 transition-opacity"
            >
              Get a {city.cityName} Dumpster Quote
            </a>
          )}
        </div>
      </section>

      {/* ── 3a. Quote survey (first-party GHL lead capture, when enabled) ── */}
      {hasSurvey && (
        <section id="get-quote" className="bg-white py-14 px-6 sm:px-8 border-b border-[#E8E4DE] scroll-mt-[140px] sm:scroll-mt-[180px]">
          <div className="max-w-[800px] mx-auto">
            <RDFLeadSurvey
              headline={`Get a Free Dumpster Rental Quote in ${city.cityName}, ${city.stateAbbr}`}
              description="Tell us about your project and we'll help connect you with a local dumpster rental provider serving your area."
              placement="city_page"
              sourcePage={`/locations/${city.slug}`}
              sourceTitle={`Dumpster Rental in ${city.cityName}, ${city.stateAbbr}`}
              note="Rolloff Dumpster Finder is a directory, not a rental company. When you submit this form, we share your project details and contact information with dumpster rental providers serving your area so they can respond to your request."
            />
          </div>
        </section>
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
      <section className="bg-charcoal py-16 px-8" id="dumpster-sizes">
        <div className="max-w-[1200px] mx-auto">
          <div className="w-10 h-[3px] bg-orange rounded-sm mb-5" />
          <h2 className="text-[clamp(22px,3vw,30px)] font-extrabold text-white tracking-tight mb-3">
            Dumpster sizes for {city.cityName} projects
          </h2>
          <p className="text-[15px] text-white/[.52] max-w-[640px] leading-[1.65]">
            Providers serving {city.cityName} deliver the standard 10- to 40-yard roll-off containers.
            The{' '}
            <Link href="/resources/how-to-choose-the-right-dumpster-size" className="text-orange underline underline-offset-2 hover:no-underline">
              dumpster size guide
            </Link>{' '}
            explains how those sizes compare and how to match one to a remodel, a roofing job, or a cleanout.
            {hasSurvey && (
              <>
                {' '}Not sure which size fits?{' '}
                <a href="#get-quote" className="text-orange underline underline-offset-2 hover:no-underline">
                  Tell us about the job in the quote form
                </a>
                .
              </>
            )}
          </p>
        </div>
      </section>

      {/* ── 5. Common Projects ─────────────────────────────── */}
      <section className="bg-white py-16 px-8 border-b border-[#E8E4DE]">
        <div className="max-w-[1200px] mx-auto mb-10">
          <div className="w-10 h-[3px] bg-orange rounded-sm mb-5" />
          <h2 className="text-[clamp(22px,3vw,30px)] font-extrabold text-charcoal tracking-tight mb-3">
            Common {city.cityName} Dumpster Rental Projects
          </h2>
          <p className="text-[15px] text-[#6B7280] max-w-[640px] leading-[1.65]">
            From older neighborhood renovations to new construction debris, here are the project
            types we most commonly help {city.cityName}-area customers with.
          </p>
        </div>
        <div className="max-w-[1200px] mx-auto mb-10 rounded-2xl overflow-hidden shadow-sm">
          <img
            src="/home-page-images/commercial-construction-roll-off-dumpster-rental.png"
            alt={`Commercial construction and renovation dumpster rental in ${city.cityName}, ${city.stateAbbr}`}
            width={1448}
            height={1086}
            loading="lazy"
            className="w-full h-[240px] sm:h-[280px] object-cover"
          />
        </div>
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {city.projects.map((p) => (
            <div
              key={p.number}
              className="bg-[#F5F4F0] border border-[#E0DEDA] border-t-2 border-t-orange rounded-sm p-5"
            >
              <div className="text-[28px] font-extrabold text-orange leading-none mb-3 tracking-tight">
                {p.number}
              </div>
              <p className="text-[13px] font-bold text-charcoal leading-[1.35] mb-2">{p.name}</p>
              <p className="text-[12px] text-[#6B7280] leading-[1.6]">{p.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── 6. Placement ───────────────────────────────────── */}
      <section className="bg-[#F5F4F0] py-16 px-8">
        <div className="max-w-[800px] mx-auto">
          <div className="w-10 h-[3px] bg-orange rounded-sm mb-5" />
          <h2 className="text-[clamp(22px,3vw,30px)] font-extrabold text-charcoal tracking-tight mb-3">
            Dumpster Placement in {city.cityName}: Driveways, Alleys & Street Access
          </h2>
          <p className="text-[16px] text-[#444F5A] leading-[1.75] mb-7">
            {city.placementIntro}
          </p>
          <ul className="space-y-4">
            {city.placementNotes.map((note, i) => (
              <li key={i} className="flex items-start gap-4">
                <span className="shrink-0 w-6 h-6 rounded-full bg-orange/[.12] text-orange text-[11px] font-bold flex items-center justify-center mt-[2px]">
                  {i + 1}
                </span>
                <p className="text-[15px] text-[#444F5A] leading-[1.7]">{note}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── 6b. Intro image, relocated here on pages where a partner banner takes its slot ── */}
      {hasBanner && (
        <section className="bg-white py-10 px-8">
          <div className="max-w-[1200px] mx-auto rounded-2xl overflow-hidden shadow-sm">
            <img
              src="/home-page-images/roll-off-dumpster-rental-residential-cleanout.png"
              alt={`Roll-off dumpster rental for a home cleanout in ${city.cityName}, ${city.stateAbbr}`}
              width={1448}
              height={1086}
              loading="lazy"
              className="w-full h-[260px] sm:h-[320px] object-cover"
            />
          </div>
        </section>
      )}

      {/* ── 7. What Can / Cannot Go In ─────────────────────── */}
      <section className="bg-white py-16 px-8 border-y border-[#E8E4DE]">
        <div className="max-w-[1200px] mx-auto">
          <div className="w-10 h-[3px] bg-orange rounded-sm mb-5" />
          <h2 className="text-[clamp(22px,3vw,30px)] font-extrabold text-charcoal tracking-tight mb-3">
            What can go in a dumpster in {city.cityName}
          </h2>
          <p className="text-[15px] text-[#6B7280] max-w-[640px] leading-[1.65]">
            Accepted and restricted items in {city.cityName} depend on the provider and the disposal
            facility that will take the load. Confirm anything unusual with the rental company before
            loading, and use our guide to{' '}
            <Link href="/resources/what-can-you-put-in-a-roll-off-dumpster" className="text-orange underline underline-offset-2 hover:no-underline">
              what can go in a roll-off dumpster
            </Link>{' '}
            for the accepted and prohibited lists.
          </p>
        </div>
      </section>

      {/* ── 7b. City planning guides (when provided) ───────── */}
      {city.localGuides && city.localGuides.length > 0 && (
        <section className="bg-white py-14 px-8 border-b border-[#E8E4DE]">
          <div className="max-w-[1200px] mx-auto">
            <div className="w-10 h-[3px] bg-orange rounded-sm mb-5" />
            <h2 className="text-[clamp(20px,2.6vw,26px)] font-extrabold text-charcoal tracking-tight mb-5">
              {city.cityName} planning guides
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-[840px]">
              {city.localGuides.map((guide) => (
                <li key={guide.href}>
                  {guide.external ? (
                    <a
                      href={guide.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block h-full border border-[#E0DEDA] rounded-sm px-4 py-3 text-[14px] font-semibold text-charcoal hover:border-orange hover:text-orange transition-colors"
                    >
                      {guide.label}
                    </a>
                  ) : (
                    <Link
                      href={guide.href}
                      className="block h-full border border-[#E0DEDA] rounded-sm px-4 py-3 text-[14px] font-semibold text-charcoal hover:border-orange hover:text-orange transition-colors"
                    >
                      {guide.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* ── 8. Neighborhoods & Service Area ───────────────── */}
      <section className="bg-[#F5F4F0] py-16 px-8">
        <div className="max-w-[1200px] mx-auto">
          <div className="w-10 h-[3px] bg-orange rounded-sm mb-5" />
          <h2 className="text-[clamp(22px,3vw,30px)] font-extrabold text-charcoal tracking-tight mb-3">
            {city.cityName} Neighborhoods & Surrounding Areas
          </h2>
          <p className="text-[15px] text-[#6B7280] max-w-[640px] leading-[1.65] mb-10">
            Rolloff Dumpster Finder helps customers across {city.cityName} neighborhoods and the
            surrounding metro area. Availability may vary by delivery location.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[.12em] text-orange mb-4">
                {city.cityName} Neighborhoods
              </p>
              <div className="flex flex-wrap gap-2">
                {city.neighborhoods.map((hood) => (
                  <span
                    key={hood}
                    className="inline-block bg-white border border-[#E0DEDA] text-charcoal text-[13px] font-medium px-3 py-[6px] rounded-sm"
                  >
                    {hood}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[.12em] text-orange mb-4">
                Nearby Cities & Suburbs
              </p>
              <div className="flex flex-wrap gap-2">
                {city.nearbyCities.map((nearby) => {
                  const matchedSlug = findCitySlug(nearby)
                  return matchedSlug ? (
                    <Link
                      key={nearby}
                      href={`/locations/${matchedSlug}`}
                      className="inline-block bg-white border border-[#E0DEDA] text-charcoal text-[13px] font-medium px-3 py-[6px] rounded-sm hover:border-orange hover:text-orange transition-colors"
                    >
                      {nearby}
                    </Link>
                  ) : (
                    <span
                      key={nearby}
                      className="inline-block bg-white border border-[#E0DEDA] text-charcoal text-[13px] font-medium px-3 py-[6px] rounded-sm"
                    >
                      {nearby}
                    </span>
                  )
                })}
              </div>
            </div>
          </div>
          <p className="mt-8 text-[14px] text-[#6B7280]">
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
              return (
                <>
                  Looking for other {s.label} cities?{' '}
                  <Link href={s.href} className="text-orange underline underline-offset-2 hover:no-underline">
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
                            <Link
                              href={`/locations/${g.slug}`}
                              className="text-orange underline underline-offset-2 hover:no-underline"
                            >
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
        </div>
      </section>

      {/* ── 9. Rental Process ──────────────────────────────── */}
      <section className="bg-charcoal py-16 px-8">
        <div className="max-w-[1200px] mx-auto">
          <div className="w-10 h-[3px] bg-orange rounded-sm mb-5" />
          <h2 className="text-[clamp(22px,3vw,30px)] font-extrabold text-white tracking-tight mb-3">
            How dumpster rental works in {city.cityName}
          </h2>
          <p className="text-[15px] text-white/[.52] max-w-[640px] leading-[1.65]">
            A {city.cityName} rental typically starts with a quote and a delivery appointment, then a
            loading period and a pickup. Our guide to{' '}
            <Link href="/resources/how-to-choose-a-dumpster-rental-company" className="text-orange underline underline-offset-2 hover:no-underline">
              choosing a dumpster rental company
            </Link>{' '}
            covers what to compare on the quote, and{' '}
            <Link href="/resources/how-long-can-you-keep-a-rental-dumpster" className="text-orange underline underline-offset-2 hover:no-underline">
              how long you can keep a rental dumpster
            </Link>{' '}
            covers the rental window and extensions.
            {hasSurvey && (
              <>
                {' '}Ready to book?{' '}
                <a href="#get-quote" className="text-orange underline underline-offset-2 hover:no-underline">
                  Request a free {city.cityName} quote
                </a>
                .
              </>
            )}
          </p>
        </div>
      </section>

      {/* ── 10. Video (city-specific, when provided) ───────── */}
      {city.youtubeVideoId && (
        <section className="bg-white py-16 px-8 border-y border-[#E8E4DE]">
          <div className="max-w-[800px] mx-auto">
            <div className="w-10 h-[3px] bg-orange rounded-sm mb-5" />
            <h2 className="text-[clamp(22px,3vw,30px)] font-extrabold text-charcoal tracking-tight mb-3">
              Roll Off Dumpster Rentals in {city.cityName}, {city.stateAbbr}
            </h2>
            <p className="text-[15px] text-[#6B7280] max-w-[640px] leading-[1.65] mb-8">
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
                className="absolute inset-0 w-full h-full rounded-lg"
              />
            </div>
          </div>
        </section>
      )}

      {/* ── 11. FAQ ────────────────────────────────────────── */}
      <section className="bg-white py-16 px-8 border-b border-[#E8E4DE]" id="faq">
        <div className="max-w-[800px] mx-auto">
          <div className="w-10 h-[3px] bg-orange rounded-sm mb-5" />
          <h2 className="text-[clamp(22px,3vw,30px)] font-extrabold text-charcoal tracking-tight mb-10">
            {city.cityName} Dumpster Rental — Frequently Asked Questions
          </h2>
          <dl className="space-y-5">
            {city.faq.map((item, i) => (
              <div
                key={i}
                className="border border-[#E8E4DE] rounded-md overflow-hidden"
              >
                <dt className="bg-[#F9F8F6] px-6 py-4 font-semibold text-charcoal text-[15px] leading-[1.4]">
                  {item.question}
                </dt>
                <dd className="px-6 py-4 text-[14px] text-[#556070] leading-[1.75]">
                  {item.answer}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── 12. Final CTA ──────────────────────────────────── */}
      <section className="relative bg-[#1A2530] py-20 px-8 overflow-hidden text-center">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg, transparent, transparent 39px, rgba(255,255,255,.025) 40px), repeating-linear-gradient(90deg, transparent, transparent 39px, rgba(255,255,255,.025) 40px)',
          }}
        />
        <div className="max-w-[600px] mx-auto relative z-10">
          <div className="w-11 h-1 bg-orange rounded-sm mx-auto mb-6" />
          <h2 className="text-[clamp(26px,4vw,40px)] font-extrabold text-white tracking-tight mb-5">
            Need a Roll Off Dumpster in {city.cityName}?
          </h2>
          <p className="text-[16px] text-white/[.58] leading-[1.7] mb-8">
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
                href="https://form.typeform.com/to/vgtrPHz6"
                target="_blank"
                rel="noopener noreferrer"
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
          <p className="mt-8 text-[13px] text-white/[.32]">
            Availability may vary. Pricing depends on debris type, weight, rental period, and
            delivery location.
          </p>
        </div>
      </section>
    </>
  )
}
