'use client'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { QUOTE_ANCHOR, quoteHref } from '@/lib/quote-link'

function NavLink({
  href,
  children,
  external,
}: {
  href: string
  children: React.ReactNode
  external?: boolean
}) {
  const pathname = usePathname()
  const isActive =
    !external && (href === '/' ? pathname === '/' : pathname.startsWith(href))

  const base = 'whitespace-nowrap transition-colors hover:text-orange'
  const active = 'text-orange font-semibold'
  const inactive = 'text-charcoal font-medium'

  if (external) {
    return (
      <a href={href} className={`${base} ${inactive}`}>
        {children}
      </a>
    )
  }

  return (
    <Link
      href={href}
      aria-current={isActive ? 'page' : undefined}
      className={`${base} ${isActive ? active : inactive}`}
    >
      {children}
    </Link>
  )
}

// Book Now: scroll to the survey when this page has one, otherwise go to /get-quote.
function BookNow({ className }: { className: string }) {
  const pathname = usePathname()
  return (
    <a
      href={quoteHref(pathname)}
      onClick={(e) => {
        const survey = document.getElementById(QUOTE_ANCHOR)
        if (!survey) return
        e.preventDefault()
        survey.scrollIntoView()
        history.replaceState(null, '', `#${QUOTE_ANCHOR}`)
      }}
      className={className}
    >
      Book Now
    </a>
  )
}

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-[#E8E6E1]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-10 min-h-[90px] sm:min-h-[170px] flex items-center justify-between gap-8">

        <Link href="/" aria-label="Rolloff Dumpster Finder home" className="shrink-0">
          <Image
            src="https://assets.cdn.filesafe.space/v57xFnmYy49mB7csJulf/media/69f7f3d66b07ab33035b936b.png"
            alt="Rolloff Dumpster Finder"
            width={220}
            height={66}
            className="w-[140px] sm:w-[170px] lg:w-[220px] h-auto"
            priority
          />
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden sm:flex flex-wrap justify-end items-center gap-x-5 gap-y-2 text-[16px] lg:gap-x-6 lg:text-[17px] xl:flex-nowrap xl:gap-6 xl:text-[18px]"
        >
          <NavLink href="/">Home</NavLink>
          <NavLink href="/resources">Resources</NavLink>
          <NavLink href="/locations">Locations</NavLink>
          <NavLink href="/providers">Providers</NavLink>
          <NavLink href="/#contact">Contact</NavLink>
          <NavLink href="/for-rental-companies">For Rental Companies</NavLink>
        </nav>

        <BookNow className="hidden sm:inline-block whitespace-nowrap bg-orange text-black font-bold text-[15px] px-5 py-3 xl:text-[18px] xl:px-[30px] xl:py-[14px] rounded-full shrink-0 hover:opacity-90 transition-opacity" />
        <BookNow className="sm:hidden bg-orange text-black font-bold px-5 py-2 rounded-full text-sm hover:opacity-90 transition-opacity" />

      </div>
      {/* Mobile-only secondary nav */}
      <nav aria-label="Mobile navigation" className="sm:hidden border-t border-[#E8E6E1] px-5 py-2 flex items-center gap-6">
        <NavLink href="/providers">Providers</NavLink>
        <NavLink href="/for-rental-companies">For Rental Companies</NavLink>
      </nav>
    </header>
  )
}
