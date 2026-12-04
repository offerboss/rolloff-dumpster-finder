import Link from 'next/link'
import type { Provider } from '@/content/providers'
import { partnerLink, telHref } from '@/lib/partner-links'
import { CONTENT_CONTAINER } from '@/lib/layout'

type Props = {
  provider: Provider
  cityName: string
  /** utm_content value identifying where this card renders. */
  placement: string
  directoryHref: string
}

export default function PreferredPartnerCard({ provider, cityName, placement, directoryHref }: Props) {
  return (
    <section className="bg-white py-14 sm:py-16 border-b border-[#E8E4DE]" aria-labelledby="preferred-partner-heading">
      <div className={CONTENT_CONTAINER}>
        <div className="w-10 h-[3px] bg-orange rounded-sm mb-5" />
        <h2
          id="preferred-partner-heading"
          className="text-2xl sm:text-3xl font-extrabold text-charcoal tracking-tight leading-[1.2] mb-4"
        >
          {cityName}-area preferred partner
        </h2>
        <p className="text-[16px] text-[#444F5A] leading-[1.75] mb-8">
          Preferred partners pay for this placement. Other {cityName}-area roll-off companies are
          listed in the{' '}
          <Link href={directoryHref} className="text-orange underline underline-offset-2 hover:no-underline">
            provider directory
          </Link>
          .
        </p>

        <article className="bg-[#F5F4F0] border border-[#E0DEDA] border-t-[3px] border-t-orange rounded-sm p-6 sm:p-8 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-[640px]">
            <p className="text-[10px] font-bold uppercase tracking-[.12em] text-orange mb-3">
              Preferred Partner · Sponsored
            </p>
            <h3 className="text-[22px] font-extrabold text-charcoal tracking-tight leading-[1.2] mb-3">
              {provider.name}
            </h3>
            <p className="text-[14px] text-[#566070] leading-[1.7] mb-4">{provider.description}</p>
            <dl className="space-y-[6px] text-[13px]">
              {provider.dumpsterSizes.length > 0 && (
                <div className="flex flex-wrap gap-x-2">
                  <dt className="font-semibold text-charcoal">Container size:</dt>
                  <dd className="text-[#566070]">{provider.dumpsterSizes.join(', ')}</dd>
                </div>
              )}
              {provider.serviceAreas.length > 0 && (
                <div className="flex flex-wrap gap-x-2">
                  <dt className="font-semibold text-charcoal">Service areas:</dt>
                  <dd className="text-[#566070]">{provider.serviceAreas.join(', ')}</dd>
                </div>
              )}
            </dl>
            {provider.callTrackingPhone && (
              <p className="mt-4 text-[14px]">
                <a
                  href={telHref(provider.callTrackingPhone)}
                  className="font-bold text-charcoal underline underline-offset-2 hover:text-orange transition-colors"
                >
                  Call {provider.callTrackingPhone}
                </a>
              </p>
            )}
          </div>
          {provider.website && (
            <a
              href={partnerLink(provider.website, placement)}
              target="_blank"
              rel="sponsored noopener"
              className="inline-block shrink-0 bg-orange text-black font-bold text-[14px] px-7 py-[13px] rounded-full hover:opacity-90 transition-opacity self-start md:self-auto"
            >
              Visit {provider.name}
            </a>
          )}
        </article>
      </div>
    </section>
  )
}
