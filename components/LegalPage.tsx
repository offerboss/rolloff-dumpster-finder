import Link from 'next/link'
import { LEGAL_DETAILS, legalContact, type LegalSection } from '@/content/legal'

type Props = {
  title: string
  path: string
  summary: string
  sections: LegalSection[]
  related: { label: string; href: string }
}

// Shared layout for the Privacy Policy and Terms of Service pages.
export default function LegalPage({ title, path, summary, sections, related }: Props) {
  const contactId = 'contact-us'
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: LEGAL_DETAILS.siteUrl },
      { '@type': 'ListItem', position: 2, name: title, item: `${LEGAL_DETAILS.siteUrl}${path}` },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <div className="bg-gray-50 border-b border-gray-200 px-6 py-3">
        <nav aria-label="Breadcrumb" className="max-w-[800px] mx-auto">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-gray-500">
            <li><Link href="/" className="hover:text-charcoal transition-colors">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li className="text-charcoal font-medium">{title}</li>
          </ol>
        </nav>
      </div>

      <article className="bg-white px-6 sm:px-8 py-14">
        <div className="max-w-[800px] mx-auto">
          <header className="mb-10">
            <div className="w-10 h-[3px] bg-orange rounded-sm mb-5" />
            <h1 className="text-[clamp(28px,4vw,40px)] font-extrabold text-charcoal tracking-tight leading-[1.1] mb-3">
              {title}
            </h1>
            <p className="text-[13px] text-[#6B7280]">Effective date: {LEGAL_DETAILS.effectiveDate || 'Not yet published'}</p>
            <p className="mt-6 text-[16px] text-[#444F5A] leading-[1.75]">{summary}</p>
          </header>

          <nav aria-label="On this page" className="mb-12 bg-[#F5F4F0] border border-[#E8E4DE] rounded-xl p-5 sm:p-6">
            <p className="text-[10px] font-bold uppercase tracking-[.12em] text-orange mb-3">On this page</p>
            <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 list-decimal pl-5 text-[14px] text-charcoal">
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="hover:text-orange transition-colors">{s.heading}</a>
                </li>
              ))}
              <li>
                <a href={`#${contactId}`} className="hover:text-orange transition-colors">{legalContact.heading}</a>
              </li>
            </ol>
          </nav>

          <div className="space-y-10">
            {sections.map((s, i) => (
              <section key={s.id} id={s.id} className="scroll-mt-[140px] sm:scroll-mt-[190px]">
                <h2 className="text-[20px] font-bold text-charcoal tracking-tight mb-3">
                  {i + 1}. {s.heading}
                </h2>
                <div className="space-y-3">
                  {s.blocks.map((b, j) =>
                    b.type === 'p' ? (
                      <p key={j} className="text-[15px] text-[#444F5A] leading-[1.75]">{b.text}</p>
                    ) : (
                      <ul key={j} className="list-disc pl-5 space-y-2 text-[15px] text-[#444F5A] leading-[1.7]">
                        {b.items.map((item) => <li key={item}>{item}</li>)}
                      </ul>
                    ),
                  )}
                </div>
              </section>
            ))}

            <section id={contactId} className="scroll-mt-[140px] sm:scroll-mt-[190px]">
              <h2 className="text-[20px] font-bold text-charcoal tracking-tight mb-3">
                {sections.length + 1}. {legalContact.heading}
              </h2>
              <address className="not-italic text-[15px] text-[#444F5A] leading-[1.75]">
                {legalContact.lines.map((line) => <span key={line} className="block">{line}</span>)}
                <a href={`mailto:${legalContact.email}`} className="block text-orange underline underline-offset-2 hover:no-underline">
                  {legalContact.email}
                </a>
                <a href={`tel:+1${legalContact.phone.replace(/\D/g, '')}`} className="block text-orange underline underline-offset-2 hover:no-underline">
                  {legalContact.phone}
                </a>
              </address>
            </section>
          </div>

          <p className="mt-14 pt-6 border-t border-[#E8E4DE] text-[13px] text-[#6B7280]">
            See also our{' '}
            <Link href={related.href} className="text-orange underline underline-offset-2 hover:no-underline">
              {related.label}
            </Link>
            .
          </p>
        </div>
      </article>
    </>
  )
}
