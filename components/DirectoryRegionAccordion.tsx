// Collapsible region block for provider directories, matching the original Texas accordion.
export default function DirectoryRegionAccordion({
  label,
  desc,
  count,
  showFeaturedAvailable,
  children,
}: {
  label: string
  desc: string
  count: number
  showFeaturedAvailable: boolean
  children: React.ReactNode
}) {
  return (
    <details className="group">
      <summary className="list-none [&::-webkit-details-marker]:hidden flex items-start justify-between gap-4 cursor-pointer px-6 py-5 hover:bg-[#F9F8F6] transition-colors select-none">
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-[5px]">
            <span className="text-[15px] font-extrabold text-charcoal tracking-tight">{label}</span>
            {count > 0 ? (
              <span className="text-[10px] font-bold uppercase tracking-[.08em] bg-[#F3F2EF] text-[#566070] px-[8px] py-[3px] rounded-sm border border-[#E5E3DE]">
                {count} {count === 1 ? 'provider' : 'providers'}
              </span>
            ) : (
              <span className="text-[10px] font-bold uppercase tracking-[.08em] bg-[#F3F2EF] text-[#9CA3AF] px-[8px] py-[3px] rounded-sm border border-[#E5E3DE]">
                No listings yet
              </span>
            )}
            {showFeaturedAvailable && (
              <span className="text-[9px] font-bold uppercase tracking-[.08em] text-orange/70 border border-orange/30 px-[7px] py-[2px] rounded-sm">
                Featured Partner Available
              </span>
            )}
          </div>
          <p className="text-[12px] text-[#6B7280] leading-[1.55]">{desc}</p>
        </div>

        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="shrink-0 mt-[3px] text-[#9CA3AF] group-open:rotate-180 transition-transform duration-200"
          aria-hidden="true"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </summary>

      <div className="border-t border-[#E8E4DE] bg-[#FAFAF8]">{children}</div>
    </details>
  )
}
