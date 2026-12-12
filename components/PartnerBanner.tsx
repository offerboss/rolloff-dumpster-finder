import type { Provider } from '@/content/providers'
import { partnerLink, telHref } from '@/lib/partner-links'

type Props = {
  provider: Provider & { banner: NonNullable<Provider['banner']>; website: string }
  cityName: string
  /** Page slug, used as utm_content. */
  pageSlug: string
}

// Standalone sponsored banner section, placed between two text sections of a city page.
export default function PartnerBanner({ provider, cityName, pageSlug }: Props) {
  const { banner } = provider
  // Name the size when the partner rents only one, so the image text matches its actual offer.
  const sizeLabel =
    provider.dumpsterSizes.length === 1 ? `${provider.dumpsterSizes[0].toLowerCase().replace(' ', '-')} ` : ''
  const disclaimer =
    banner.disclaimer?.textBySlug?.[pageSlug] ??
    (banner.disclaimer?.citySlugs.includes(pageSlug) ? banner.disclaimer.text : null)
  return (
    <section aria-label={`${provider.name}, preferred partner`} className="bg-white py-10 px-6 sm:px-8">
      <div className="max-w-[760px] mx-auto">
        <p className="text-center text-[10px] font-bold uppercase tracking-[.12em] text-[#9CA3AF] mb-3">
          Preferred Partner · Sponsored
        </p>
        <a
          href={partnerLink(provider.website, pageSlug, banner.utmCampaign)}
          target="_blank"
          rel="sponsored noopener"
          aria-label={`Visit ${provider.name} (opens in new tab)`}
          className="block rounded-2xl overflow-hidden border border-[#E8E4DE] shadow-sm hover:shadow-md transition-shadow"
        >
          <img
            src={banner.src}
            alt={`${provider.name}: ${cityName} ${sizeLabel}roll-off dumpster rentals, junk removal, and demolition`}
            width={banner.width}
            height={banner.height}
            loading="lazy"
            className="block w-full h-auto"
          />
        </a>
        {disclaimer && (
          <p className="text-center mt-3 text-[11px] leading-[1.5] text-[#9CA3AF]">{disclaimer}</p>
        )}
        {provider.callTrackingPhone && (
          <p className="text-center mt-4 text-[15px] text-charcoal">
            <a
              href={telHref(provider.callTrackingPhone)}
              className="font-bold underline underline-offset-2 hover:text-orange transition-colors"
            >
              Call {provider.name}: {provider.callTrackingPhone}
            </a>
          </p>
        )}
      </div>
    </section>
  )
}
