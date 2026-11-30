import type { Provider } from '@/content/providers'
import { partnerLink } from '@/lib/partner-links'

type Props = {
  provider: Provider & { banner: NonNullable<Provider['banner']>; website: string }
  cityName: string
  /** Page slug, used as utm_content. */
  pageSlug: string
}

export default function PartnerBanner({ provider, cityName, pageSlug }: Props) {
  const { banner } = provider
  return (
    <aside aria-label={`${provider.name}, preferred partner`} className="max-w-[1200px] mx-auto mt-12">
      <p className="text-[10px] font-bold uppercase tracking-[.12em] text-[#9CA3AF] mb-2">
        Preferred Partner · Sponsored
      </p>
      <a
        href={partnerLink(provider.website, pageSlug, banner.utmCampaign)}
        target="_blank"
        rel="sponsored noopener"
        className="block rounded-2xl overflow-hidden shadow-sm ring-1 ring-[#E8E4DE] hover:ring-orange transition"
      >
        <img
          src={banner.src}
          alt={`${provider.name}: ${cityName} roll-off dumpster rentals, junk removal, and demolition`}
          width={banner.width}
          height={banner.height}
          loading="lazy"
          className="block w-full h-auto"
        />
      </a>
    </aside>
  )
}
