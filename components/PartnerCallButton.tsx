import type { Provider } from '@/content/providers'
import { callTracking } from '@/lib/partner-links'

type Props = {
  provider: Provider
  /** md for banners, sm to sit beside the small directory buttons. */
  size?: 'md' | 'sm'
}

const SIZES = {
  md: 'text-[15px] px-7 py-[13px] gap-2',
  sm: 'text-[12px] px-[18px] py-[9px] gap-[6px]',
}

// Tracked call button for a Preferred Partner. Renders nothing unless the provider has
// call tracking enabled with both a display number and a tracking number configured.
export default function PartnerCallButton({ provider, size = 'md' }: Props) {
  const call = callTracking(provider)
  if (!call) return null
  const icon = size === 'md' ? 16 : 13
  return (
    <a
      href={call.href}
      aria-label={`Call ${provider.name} at ${call.display}`}
      className={`inline-flex items-center justify-center bg-orange text-black font-bold rounded-full hover:opacity-90 transition-opacity whitespace-nowrap ${SIZES[size]}`}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={icon}
        height={icon}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="shrink-0"
      >
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
      Call {call.display}
    </a>
  )
}
