import Link from 'next/link'
import type { Provider } from '@/content/providers'
import { cityLocations } from '@/content/locations'
import { partnerLink } from '@/lib/partner-links'
import PartnerCallButton from '@/components/PartnerCallButton'

type Props = {
  provider: Provider
  /** utm_content value for the tracked website link, e.g. 'providers-texas'. */
  placement: string
  /** Region name for the card label. Defaults to the provider's legacy primaryRegion. */
  regionLabel?: string
}

// Preferred Partner card used in state and regional provider directories.
export default function DirectoryFeaturedCard({ provider, placement, regionLabel }: Props) {
  return (
    <article
      className="bg-white border border-[#E0DEDA] border-t-[3px] border-t-orange rounded-sm p-7 flex flex-col"
    >
      <div className="flex items-center justify-between gap-3 mb-4">
        <p className="text-[9px] font-bold uppercase tracking-[.12em] text-orange">
          ● Preferred Partner — {regionLabel ?? provider.primaryRegion?.replace(' / ', ' · ')}
        </p>
        <span className="text-[9px] font-bold uppercase tracking-[.08em] bg-[#F3F2EF] text-[#6B7280] px-[8px] py-[3px] rounded-sm border border-[#E5E3DE]">
          Sponsored
        </span>
      </div>
      <h3 className="text-[22px] font-extrabold text-charcoal tracking-tight leading-[1.2] mb-2">
        {provider.name}
      </h3>
      {provider.description && (
        <p className="text-[13px] text-[#566070] leading-[1.65] mb-4 flex-1">
          {provider.description}
        </p>
      )}
      <div className="space-y-2 mb-6">
        {provider.dumpsterSizes.length > 0 && (
          <p className="text-[12px] text-[#566070]">
            <span className="font-semibold text-charcoal">Container size: </span>
            {provider.dumpsterSizes.join(', ')}
          </p>
        )}
        {provider.serviceAreas.length > 0 && (
          <p className="text-[12px] text-[#566070]">
            <span className="font-semibold text-charcoal">Service areas: </span>
            {provider.serviceAreas.join(', ')}
          </p>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        {provider.website && (
          <a
            href={partnerLink(provider.website, placement)}
            target="_blank"
            rel="sponsored noopener"
            className="inline-block bg-orange text-black font-bold text-[12px] px-[18px] py-[9px] rounded-full hover:opacity-90 transition-opacity"
          >
            Visit Website
          </a>
        )}
        <PartnerCallButton provider={provider} size="sm" />
        {provider.featuredCitySlugs?.map((slug) => (
          <Link
            key={slug}
            href={`/locations/${slug}`}
            className="text-[12px] font-semibold text-orange underline underline-offset-2 hover:no-underline"
          >
            {cityLocations.find((c) => c.slug === slug)?.cityName} dumpster rental guide
          </Link>
        ))}
      </div>
    </article>
  )
}
