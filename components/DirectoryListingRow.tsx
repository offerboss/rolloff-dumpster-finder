import type { Provider } from '@/content/providers'

// Standard public listing row used in state and regional provider directories.
export default function DirectoryListingRow({ provider }: { provider: Provider }) {
  return (
    <div
      className="px-6 py-4 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3"
    >
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center gap-2 mb-[4px]">
          <p className="text-[13px] font-bold text-charcoal leading-[1.3]">
            {provider.name}
          </p>
          <span className="text-[8px] font-bold uppercase tracking-[.08em] text-[#9CA3AF] bg-white px-[6px] py-[2px] rounded-sm border border-[#E5E3DE]">
            Public Listing
          </span>
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-[3px]">
          {provider.serviceType && (
            <p className="text-[11px] text-[#566070]">
              <span className="font-semibold text-charcoal">Service: </span>
              {provider.serviceType}
            </p>
          )}
          {provider.cities && provider.cities.length > 0 && (
            <p className="text-[11px] text-[#566070]">
              <span className="font-semibold text-charcoal">City: </span>
              {provider.cities.join(', ')}
            </p>
          )}
          {provider.ownershipType && (
            <p className="text-[11px] text-[#566070]">
              <span className="font-semibold text-charcoal">Ownership: </span>
              {provider.ownershipType}
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-row sm:flex-col gap-x-4 gap-y-[5px] sm:items-end shrink-0">
        {provider.phone && (
          <a
            href={`tel:${provider.phone.replace(/\D/g, '')}`}
            className="text-[12px] font-semibold text-charcoal hover:text-orange transition-colors"
          >
            {provider.phone}
          </a>
        )}
        {provider.website && (
          <a
            href={provider.website}
            target="_blank"
            rel="nofollow noopener noreferrer"
            className="text-[11px] font-semibold text-orange hover:underline"
          >
            Website →
          </a>
        )}
      </div>
    </div>
  )
}
