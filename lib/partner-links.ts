// Tracked outbound links for paid Preferred Partner placements.
// The partner agreement calls for tracking parameters on featured website links
// so referral traffic from each placement can be attributed.

export function partnerLink(
  website: string,
  placement: string,
  campaign: string = 'preferred-partner',
): string {
  const url = new URL(website)
  url.searchParams.set('utm_source', 'rolloffdumpsterfinder')
  url.searchParams.set('utm_medium', 'referral')
  url.searchParams.set('utm_campaign', campaign)
  url.searchParams.set('utm_content', placement)
  return url.toString()
}

// tel: href for a partner phone number, e.g. '(281) 555-0100' -> 'tel:+12815550100'.
export function telHref(phone: string): string {
  const digits = phone.replace(/\D/g, '')
  return `tel:${digits.length === 10 ? `+1${digits}` : `+${digits}`}`
}

type CallTrackingFields = {
  callTrackingEnabled?: boolean
  displayPhone?: string | null
  trackingPhone?: string | null
}

// Tracked call link for a partner: shows the partner's own number but dials the tracking number.
// Returns null unless tracking is enabled and both numbers are valid US numbers.
export function callTracking(p: CallTrackingFields): { display: string; href: string } | null {
  if (!p.callTrackingEnabled || !p.displayPhone || !p.trackingPhone) return null
  const valid = (n: string) => /^1?\d{10}$/.test(n.replace(/\D/g, ''))
  if (!valid(p.displayPhone) || !valid(p.trackingPhone)) return null
  return { display: p.displayPhone, href: telHref(p.trackingPhone) }
}
