import { casesSection, cta } from '../../data/content'
import { homeHighlights } from '../../data/cases'
import { ActionLink, ArrowIcon, Fade, GhostIndex, Headline, SectionRule } from '../ui/primitives'

/** Cases — três destaques com link. */
export function CasesHighlight({ index }: { index: string }) {
  return (
    <section id="cases" className="relative bg-paper py-24 text-navy-900 sm:py-32 lg:py-40">
      <div className="shell">
        <SectionRule index={index} label={casesSection.kicker} tone="light" />

        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="text-navy-900">
            <Headline lines={casesSection.headline} size="clamp(2rem, 4.2vw, 3.9rem)" />
          </h2>
          <Fade>
            <ActionLink href="/cases" variant="ghost" className="text-navy-900">
              {cta.allCases}
            </ActionLink>
          </Fade>
        </div>

        <ul className="mt-14 grid gap-px border-t border-navy-900/12 bg-navy-900/12 sm:mt-20 lg:grid-cols-3">
          {homeHighlights.map((c, i) => {
            const first = c.entries[0]
            return (
              <Fade key={c.slug} as="li">
                <a
                  href={c.path}
                  className="group relative flex h-full flex-col overflow-hidden bg-paper px-7 pt-9 pb-10 transition-colors duration-[600ms] hover:bg-white lg:px-9 lg:pt-11 lg:pb-12"
                >
                  <GhostIndex className="absolute -top-3 right-4 text-[5.5rem] text-navy-900/[0.045] transition-colors duration-700 group-hover:text-accent/10">
                    {String(i + 1).padStart(2, '0')}
                  </GhostIndex>
                  <span
                    aria-hidden
                    className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-[750ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                  />

                  <span className="label-tech relative text-steel">
                    {c.entries.length > 1 ? first.year : `${first.segment} · ${first.year}`}
                  </span>
                  <h3 className="display-tight relative mt-5 text-[1.3rem] text-navy-900">
                    {c.cardTitle ?? c.h1}
                  </h3>
                  <p className="relative mt-4 flex-1 text-[14.5px] leading-relaxed text-steel">
                    {c.highlight}
                  </p>
                  <span
                    aria-hidden
                    className="relative mt-8 grid h-10 w-10 place-items-center border border-navy-900/20 text-navy-900 transition-colors duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-white"
                  >
                    <ArrowIcon className="h-[9px] w-[15px]" />
                  </span>
                </a>
              </Fade>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
