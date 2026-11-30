'use client'

import { useEffect, useState, type ReactNode } from 'react'
import Link from 'next/link'
import Script from 'next/script'
import { getLandingPage, getUtmParams, getReferrer } from '@/lib/rdf-attribution'

// RDF GHL quote survey. Used on city pages, resource articles, and /get-quote.
// Each instance gets a unique DOM id (survey ID + placement) so form_embed.js
// resizes and routes postMessage traffic for every copy independently.
const SURVEY_ID = 'WgVkZYl4tP4ayvQI11V1'
const SITE_NAME = 'Rolloff Dumpster Finder'

// Bootstrap height passed to GHL. form_embed.js overrides this once the
// survey reports its real per-slide size via postMessage.
const INITIAL_HEIGHT = 500

// Skeleton height shown before the iframe src is computed client-side.
// Smaller than INITIAL_HEIGHT — it is our loading state choice, not a claim
// about the survey's rendered height.
const SKELETON_HEIGHT = 320

export type SurveyPlacement =
  | 'mid_article'
  | 'bottom_article'
  | 'get_quote_page'
  | 'location_hub'
  | 'city_page'
  | 'provider_directory'
  | 'homepage'

interface RDFLeadSurveyProps {
  headline: string
  description: string
  placement: SurveyPlacement
  /** URL path of the page, e.g. "/resources/20-yard-dumpster-rental". */
  sourcePage: string
  /** Clean page title for attribution — not the full <title> tag. */
  sourceTitle: string
  className?: string
  /** DOM id for in-page quote CTAs to scroll to (e.g. "get-quote"). */
  anchorId?: string
  /**
   * On /get-quote: use the "from" query param (the RDF page whose CTA sent the
   * visitor here) as the source page, so GHL records where the inquiry started.
   */
  sourcePageFromQuery?: boolean
  /** Overrides the default provider-sharing disclosure under the survey. */
  note?: ReactNode
}

const defaultNote = (
  <>
    Rolloff Dumpster Finder is a directory, not a rental company. When you submit this form, we share
    your project details and contact information with dumpster rental providers serving your area so
    they can respond to your request. See our{' '}
    <Link href="/privacy-policy" className="underline underline-offset-2 hover:text-orange">
      Privacy Policy
    </Link>
    .
  </>
)

/** Accepts only same-site paths like "/locations/x", never full or protocol-relative URLs. */
function safeFromPath(value: string | null): string | null {
  if (!value || !value.startsWith('/') || value.startsWith('//') || value.length > 200) return null
  return value
}

export default function RDFLeadSurvey({
  headline,
  description,
  placement,
  sourcePage,
  sourceTitle,
  className = '',
  anchorId,
  sourcePageFromQuery = false,
  note = defaultNote,
}: RDFLeadSurveyProps) {
  const instanceId = `${SURVEY_ID}-${placement}`
  const baseSrc = `https://api.leadconnectorhq.com/widget/survey/${SURVEY_ID}`

  // Attribution params are browser-only (localStorage, document.referrer,
  // current URL query string). The iframe is not rendered at all until those
  // params are ready — SSR and the first client render both emit no iframe,
  // so there is no hydration mismatch. The attributed src mounts once in the
  // effect below.
  const [src, setSrc] = useState<string | null>(null)

  useEffect(() => {
    const fromPath = sourcePageFromQuery
      ? safeFromPath(new URLSearchParams(window.location.search).get('from'))
      : null

    const params = new URLSearchParams()
    params.set('rdf_source_site', SITE_NAME)
    params.set('rdf_source_page', fromPath ?? sourcePage)
    params.set('rdf_source_title', sourceTitle)
    params.set('rdf_cta_placement', placement)

    const landingPage = getLandingPage()
    if (landingPage) params.set('rdf_landing_page', landingPage)

    for (const [key, value] of Object.entries(getUtmParams())) {
      params.set(key, value)
    }

    const referrer = getReferrer()
    if (referrer) params.set('rdf_referrer', referrer)

    setSrc(`${baseSrc}?${params.toString()}`)
    // Props are stable per instance — intentionally run once on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div id={anchorId} className={`${anchorId ? 'scroll-mt-[140px] sm:scroll-mt-[190px] ' : ''}${className}`}>
      <div className="bg-[#F5F4F0] border border-[#E8E4DE] rounded-2xl p-4 sm:p-6">
        <div className="w-8 h-[3px] bg-orange rounded-sm mb-4" />
        <h2 className="text-xl sm:text-2xl font-bold text-charcoal mb-1.5">{headline}</h2>
        <p className="text-[#6B7280] text-sm sm:text-base mb-4">{description}</p>
        <div
          className="rounded-xl overflow-hidden bg-white"
          style={!src ? { minHeight: SKELETON_HEIGHT } : undefined}
        >
          {src && (
            <iframe
              src={src}
              id={`inline-${instanceId}`}
              style={{
                width: '100%',
                height: `${INITIAL_HEIGHT}px`,
                border: 'none',
                borderRadius: '8px',
              }}
              data-layout="{'id':'INLINE'}"
              data-trigger-type="alwaysShow"
              data-trigger-value=""
              data-activation-type="alwaysActivated"
              data-activation-value=""
              data-deactivation-type="neverDeactivate"
              data-deactivation-value=""
              data-form-name={`RDF Lead Survey — ${placement}`}
              data-height={String(INITIAL_HEIGHT)}
              data-layout-iframe-id={`inline-${instanceId}`}
              data-form-id={SURVEY_ID}
              data-cookie-consent="true"
              data-cookie-consent-provider="auto"
              title={headline}
              className="w-full"
            />
          )}
        </div>
        {note && <p className="mt-4 text-[12px] leading-[1.6] text-[#6B7280]">{note}</p>}
      </div>
      <Script src="https://link.msgsndr.com/js/form_embed.js" strategy="afterInteractive" />
    </div>
  )
}
