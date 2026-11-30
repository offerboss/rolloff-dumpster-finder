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
