import type { ReactNode } from 'react'
import { CONTENT_CONTAINER } from '@/lib/layout'

type Tone = 'white' | 'sand' | 'dark'

type Props = {
  /** Section heading (rendered as the H2). Omit for sections whose child supplies its own heading. */
  title?: ReactNode
  id?: string
  tone?: Tone
  /** Hairline divider above, below, or both. */
  divider?: 'top' | 'bottom' | 'both'
  /** Extra classes for the outer full-width <section> (e.g. scroll-mt). */
  className?: string
  children?: ReactNode
}

const toneClasses: Record<Tone, string> = {
  white: 'bg-white',
  sand: 'bg-[#F5F4F0]',
  dark: 'bg-charcoal',
}

const dividerClasses = {
  top: 'border-t border-[#E8E4DE]',
  bottom: 'border-b border-[#E8E4DE]',
  both: 'border-y border-[#E8E4DE]',
}

/**
 * Full-width city page section. The background spans the viewport; the content sits
 * in the shared article-width column, left-aligned, with an accent bar over the H2.
 */
export default function CitySection({ title, id, tone = 'white', divider, className = '', children }: Props) {
  const dark = tone === 'dark'
  return (
    <section
      id={id}
      className={`${toneClasses[tone]} ${divider ? dividerClasses[divider] : ''} py-14 sm:py-16 ${className}`.trim()}
    >
      <div className={CONTENT_CONTAINER}>
        {title && (
          <>
            <div className="w-10 h-[3px] bg-orange rounded-sm mb-5" />
            <h2
              className={`text-2xl sm:text-3xl font-extrabold tracking-tight leading-[1.2] mb-4 ${
                dark ? 'text-white' : 'text-charcoal'
              }`}
            >
              {title}
            </h2>
          </>
        )}
        {children}
      </div>
    </section>
  )
}
