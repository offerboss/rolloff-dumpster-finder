import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { cityLocations } from '@/content/locations'
import {
  TEXAS_REGIONS,
  isTexasRegionPublished,
  texasProvidersInRegion,
  texasRegionById,
  texasRegionHref,
  type TexasRegion,
} from '@/content/texas-regions'
import { TEXAS_REGION_COPY } from '@/content/texas-region-pages'
import DirectoryFeaturedCard from '@/components/DirectoryFeaturedCard'
import DirectoryListingRow from '@/components/DirectoryListingRow'
import { quoteHref } from '@/lib/quote-link'

const SITE = 'https://www.rolloffdumpsterfinder.com'
const OG_IMAGE = `${SITE}/home-page-images/commercial-construction-roll-off-dumpster-rental.png`

// Same wording as the No Bull city-page banners.
const PARTNER_AVAILABILITY_NOTE =
  'Contact No Bull Waste Solutions to confirm service availability for your project location. Local municipal requirements and service restrictions may apply.'

type Props = { params: Promise<{ region: string }> }

function findRegion(slug: string): TexasRegion | undefined {
  return TEXAS_REGIONS.find((r) => r.slug === slug)
}

function countLabel(n: number): string {
  return `${n} ${n === 1 ? 'company' : 'companies'}`
}

export async function generateStaticParams() {
  return TEXAS_REGIONS.map((r) => ({ region: r.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { region: slug } = await params
  const region = findRegion(slug)
  if (!region) return {}
  const url = `${SITE}${texasRegionHref(region)}`
  const published = isTexasRegionPublished(region.id)
  const count = texasProvidersInRegion(region.id).length
  const copy = TEXAS_REGION_COPY[region.id]
  const title = `${region.name} Roll-Off Dumpster Rentals`
  const description =
    published && copy
      ? `${count} roll-off dumpster ${count === 1 ? 'company' : 'companies'} listed in ${copy.summary}. Compare phones, websites and city guides, or get a quote.`
      : count > 0
        ? `Roll-off dumpster rental listings for the ${region.name} region of Texas. Listings here are still being verified.`
        : `Roll-off dumpster rental listings for the ${region.name} region of Texas. No companies are listed here yet.`

  return {
    title,
    description,
    alternates: { canonical: url },
    // Unpublished regions (no live listings, or held) build as holding pages: kept out of
    // search until ready (they also stay out of the sitemap and hub links).
    ...(published ? {} : { robots: { index: false, follow: true } }),
    openGraph: {
      title: `${title} | Rolloff Dumpster Finder`,
      description,
      url,
      siteName: 'Rolloff Dumpster Finder',
      type: 'website',
      images: [
        {
          url: OG_IMAGE,
          width: 1448,
          height: 1086,
          alt: `Roll-off dumpster rental in the ${region.name} region of Texas`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | Rolloff Dumpster Finder`,
      description,
      images: [OG_IMAGE],
    },
  }
}

export default async function TexasRegionPage({ params }: Props) {
  const { region: slug } = await params
  const region = findRegion(slug)
  if (!region) notFound()

  const path = texasRegionHref(region)
  const providers = texasProvidersInRegion(region.id)
  const featured = providers.filter((p) => p.featured)
  const standard = providers.filter((p) => !p.featured)
  const published = isTexasRegionPublished(region.id)
  const copy = TEXAS_REGION_COPY[region.id]
  const cityGuides = region.citySlugs
    .map((s) => cityLocations.find((c) => c.slug === s))
    .filter((c): c is NonNullable<typeof c> => Boolean(c))
  const nearby = region.nearby.map(texasRegionById)

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'Locations', item: `${SITE}/locations` },
      { '@type': 'ListItem', position: 3, name: 'Texas', item: `${SITE}/locations/texas` },
      { '@type': 'ListItem', position: 4, name: region.name, item: `${SITE}${path}` },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Dark hero */}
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
          <nav aria-label="Breadcrumb" className="text-[11px] font-bold uppercase tracking-[.14em] text-orange/60 mb-4">
            <Link href="/locations" className="hover:text-orange transition-colors">
              Locations
            </Link>
            {' / '}
            <Link href="/locations/texas" className="hover:text-orange transition-colors">
              Texas
            </Link>
            {' / '}
            {region.name}
          </nav>
          <h1 className="text-[clamp(28px,5vw,50px)] font-extrabold text-white leading-[1.08] tracking-tight mb-5">
            {region.name} Roll-Off Dumpster Rentals
          </h1>
          {published ? (
            <>
              <p className="text-[17px] text-white/[.58] max-w-[640px] leading-[1.65]">
                {countLabel(providers.length)} listed in {copy?.summary ?? region.name}. Compare
                phone numbers and websites below, or send one quote request and let us find a match.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <a
                  href={quoteHref(path)}
                  className="inline-block bg-orange text-black font-bold text-[14px] px-[28px] py-[13px] rounded-full hover:opacity-90 transition-opacity text-center"
                >
                  Get a Quote
                </a>
                <a
                  href="#providers"
                  className="inline-block text-white/70 font-semibold text-[14px] px-[28px] py-[13px] rounded-full border border-white/[.18] hover:border-white/40 hover:text-white transition-all text-center"
                >
                  Browse {countLabel(providers.length)}
                </a>
              </div>
            </>
          ) : (
            <p className="text-[17px] text-white/[.58] max-w-[640px] leading-[1.65]">
              {providers.length > 0
                ? 'This region page is not ready yet. The companies we have found here are still being verified.'
                : 'No roll-off dumpster rental companies are listed in this region yet. We are still researching providers here.'}
            </p>
          )}
        </div>
      </section>

      {/* Intro and coverage */}
      <section className="bg-white border-b border-[#E8E4DE] py-14 px-8">
        <div className="max-w-[1200px] mx-auto flex flex-col lg:flex-row gap-12">
          <div className="max-w-[640px] space-y-4">
            {(published ? (copy?.intro ?? []) : []).map((para) => (
              <p key={para.slice(0, 40)} className="text-[15px] text-[#566070] leading-[1.75]">
                {para}
              </p>
            ))}
            {!published && (
              <p className="text-[15px] text-[#566070] leading-[1.75]">
                Until this region page is ready, the statewide{' '}
                <Link href="/providers/texas" className="text-orange font-semibold underline underline-offset-2 hover:no-underline">
                  Texas provider directory
                </Link>{' '}
                lists every Texas company we have, by region.
              </p>
            )}
          </div>
          <div className="lg:max-w-[420px] space-y-6">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[.12em] text-[#9CA3AF] mb-2">
                Counties in this region
              </p>
              <p className="text-[13px] text-[#566070] leading-[1.7]">{region.counties.join(', ')}</p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[.12em] text-[#9CA3AF] mb-2">
                Cities and towns
              </p>
              <p className="text-[13px] text-[#566070] leading-[1.7]">
                {region.majorCities.slice(0, 18).join(', ')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* City guides */}
      {cityGuides.length > 0 && (
        <section className="bg-[#F5F4F0] py-14 px-8">
          <div className="max-w-[1200px] mx-auto">
            <div className="w-10 h-[3px] bg-orange rounded-sm mb-[14px]" />
            <h2 className="text-[clamp(22px,3vw,30px)] font-extrabold text-charcoal tracking-tight mb-2">
              City Dumpster Rental Guides in {region.name}
            </h2>
            <p className="text-[15px] text-[#6B7280] leading-[1.6] mb-8">
              Local rules, sizes and pricing notes for the cities we have written up.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-3">
              {cityGuides.map((city) => (
                <Link
                  key={city.slug}
                  href={`/locations/${city.slug}`}
                  className="text-[14px] font-semibold text-orange hover:underline underline-offset-2"
                >
                  {city.cityName} dumpster rental →
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Provider listings */}
      {published && (
        <section
          id="providers"
          className="bg-white border-y border-[#E8E4DE] py-16 px-8 scroll-mt-[110px] sm:scroll-mt-[190px]"
        >
          <div className="max-w-[1200px] mx-auto">
            <div className="w-10 h-[3px] bg-orange rounded-sm mb-[14px]" />
            <h2 className="text-[clamp(22px,3vw,30px)] font-extrabold text-charcoal tracking-tight mb-2">
              Roll-Off Dumpster Companies in {region.name}
            </h2>
            <p className="text-[15px] text-[#6B7280] leading-[1.6] mb-1">
              {countLabel(providers.length)} listed.
            </p>
            <p className="text-[13px] text-[#9CA3AF] leading-[1.6] mb-8">
              Standard listings are compiled from public business information and have not yet been
              confirmed by the provider. Each company is listed once, under the region where it
              operates, even if it also serves nearby regions.
            </p>

            {featured.length > 0 && (
              <div className="grid grid-cols-1 gap-4 mb-8">
                {featured.map((provider) => (
                  <div key={provider.id}>
                    <DirectoryFeaturedCard
                      provider={provider}
                      placement={`region-${region.slug}`}
                      regionLabel={region.name}
                    />
                    <p className="mt-3 text-[12px] text-[#6B7280] leading-[1.6]">
                      {PARTNER_AVAILABILITY_NOTE}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {standard.length > 0 && (
              <div className="border border-[#E8E4DE] rounded-sm overflow-hidden bg-[#FAFAF8] divide-y divide-[#EEEAE4]">
                {standard.map((provider) => (
                  <DirectoryListingRow key={provider.id} provider={provider} />
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Before you book */}
      {published && copy && (
        <section className="bg-[#F5F4F0] py-16 px-8">
          <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <div className="w-10 h-[3px] bg-orange rounded-sm mb-[14px]" />
              <h2 className="text-[clamp(22px,3vw,30px)] font-extrabold text-charcoal tracking-tight mb-4">
                Before You Book in {region.name}
              </h2>
              <ul className="space-y-3">
                {copy.localNotes.map((note) => (
                  <li key={note.slice(0, 40)} className="text-[14px] text-[#566070] leading-[1.7] pl-4 border-l-2 border-orange/40">
                    {note}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-[16px] font-extrabold text-charcoal tracking-tight mb-3 lg:mt-[37px]">
                Questions to ask every company
              </h3>
              <ul className="space-y-2 text-[14px] text-[#566070] leading-[1.7] list-disc pl-5">
                <li>Which container sizes do you rent, and which one fits my job</li>
                <li>How many days and how many tons are included in the price</li>
                <li>What is the charge for each ton over the limit, and for extra days</li>
                <li>Which materials do you refuse, such as tires, paint or appliances</li>
                <li>Does a container on the street need a city permit at my address</li>
              </ul>
              <p className="mt-5 text-[14px] text-[#566070] leading-[1.7]">
                Not sure about size? The{' '}
                <Link href="/resources/how-to-choose-the-right-dumpster-size" className="text-orange font-semibold underline underline-offset-2 hover:no-underline">
                  dumpster size guide
                </Link>{' '}
                covers what fits in each one.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Nearby regions and statewide links */}
      <section className="bg-white border-t border-[#E8E4DE] py-14 px-8">
        <div className="max-w-[1200px] mx-auto flex flex-col lg:flex-row gap-12 justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[.12em] text-[#9CA3AF] mb-4">
              Nearby Texas regions
            </p>
            <ul className="space-y-2">
              {nearby.map((r) =>
                isTexasRegionPublished(r.id) ? (
                  <li key={r.id}>
                    <Link
                      href={texasRegionHref(r)}
                      className="text-[14px] font-semibold text-orange hover:underline underline-offset-2"
                    >
                      {r.name} →
                    </Link>
                  </li>
                ) : (
                  <li key={r.id} className="text-[14px] text-[#9CA3AF]">
                    {r.name} <span className="text-[12px]">(listings in progress)</span>
                  </li>
                ),
              )}
            </ul>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[.12em] text-[#9CA3AF] mb-4">
              All of Texas
            </p>
            <ul className="space-y-2">
              <li>
                <Link href="/locations/texas" className="text-[14px] font-semibold text-orange hover:underline underline-offset-2">
                  Texas dumpster rental guide →
                </Link>
              </li>
              <li>
                <Link href="/providers/texas" className="text-[14px] font-semibold text-orange hover:underline underline-offset-2">
                  Texas provider directory, all regions →
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA band */}
      <section className="bg-[#1A2530] py-[72px] px-8 text-center">
        <div className="w-11 h-1 bg-orange rounded-sm mx-auto mb-6" />
        {published ? (
          <>
            <h2 className="text-[clamp(26px,4vw,38px)] font-extrabold text-white tracking-tight mb-[14px]">
              Need a Dumpster in {region.name}?
            </h2>
            <p className="text-[16px] text-white/[.52] max-w-[520px] mx-auto mb-8 leading-[1.65]">
              Tell us the address, the job and the size you have in mind. One request, and you can
              still call the companies above yourself.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href={quoteHref(path)}
                className="inline-block bg-orange text-black font-bold text-[14px] px-[28px] py-[13px] rounded-full hover:opacity-90 transition-opacity"
              >
                Get a Quote
              </a>
              <Link
                href="/for-rental-companies"
                className="inline-block text-white/60 font-semibold text-[14px] px-[28px] py-[13px] rounded-full border border-white/[.18] hover:border-white/40 hover:text-white transition-all"
              >
                List Your Company
              </Link>
            </div>
          </>
        ) : (
          <>
            <h2 className="text-[clamp(26px,4vw,38px)] font-extrabold text-white tracking-tight mb-[14px]">
              Rent Roll-Offs in {region.name}?
            </h2>
            <p className="text-[16px] text-white/[.52] max-w-[520px] mx-auto mb-8 leading-[1.65]">
              Standard listings are free for local roll-off dumpster rental companies.
            </p>
            <Link
              href="/for-rental-companies"
              className="inline-block bg-orange text-black font-bold text-[14px] px-[28px] py-[13px] rounded-full hover:opacity-90 transition-opacity"
            >
              List Your Company
            </Link>
          </>
        )}
      </section>
    </>
  )
}
