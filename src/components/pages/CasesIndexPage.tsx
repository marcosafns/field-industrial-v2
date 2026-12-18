import { allCases, caseMeta, casesIndex } from '../../data/cases'
import { ArrowIcon, Fade, GhostIndex } from '../ui/primitives'
import { CtaBand, OtherServices, PageHero } from './shared'

/** /cases — os cinco cases em cards. */
export function CasesIndexPage() {
  return (
    <>
      <PageHero eyebrow="Cases" title={casesIndex.h1} intro={casesIndex.intro} />

      <section className="relative bg-paper py-20 text-navy-900 sm:py-28">
        <div className="shell">
          <ul className="grid border-t border-l border-navy-900/12 sm:grid-cols-2 lg:grid-cols-3">
            {allCases.map((c, i) => {
              const n = c.numbers[0]
              return (
                <Fade key={c.id} as="li" className="border-r border-b border-navy-900/12">
                  <a
                    href={c.href}
                    className="group relative flex h-full flex-col overflow-hidden bg-paper px-7 pt-9 pb-10 transition-colors duration-[600ms] hover:bg-white lg:px-9"
                  >
                    <GhostIndex className="absolute -top-3 right-4 text-[5.5rem] text-navy-900/[0.045] transition-colors duration-700 group-hover:text-accent/10">
                      {String(i + 1).padStart(2, '0')}
                    </GhostIndex>
                    <span
                      aria-hidden
                      className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-[750ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                    />
                    <span className="label-tech relative leading-relaxed text-steel">{caseMeta(c)}</span>
                    <h2 className="display-tight relative mt-5 text-[1.3rem] text-navy-900">{c.title}</h2>
                    <p className="relative mt-4 flex-1 text-[14.5px] leading-relaxed text-steel">
                      {c.challenge}
                    </p>
                    <div className="relative mt-8 flex items-end justify-between gap-4 border-t border-navy-900/12 pt-5">
                      <span>
                        {n.pre && <span className="block text-[13px] text-steel">{n.pre}</span>}
                        <span
                          className="display block text-navy-900"
                          style={{ fontSize: '1.6rem', fontVariationSettings: "'wdth' 106" }}
                        >
                          {n.value}
                        </span>
                        {n.label && <span className="mt-1 block text-[13px] text-steel">{n.label}</span>}
                      </span>
                      <span
                        aria-hidden
                        className="grid h-10 w-10 shrink-0 place-items-center border border-navy-900/20 text-navy-900 transition-colors duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-white"
                      >
                        <ArrowIcon className="h-[9px] w-[15px]" />
                      </span>
                    </div>
                  </a>
                </Fade>
              )
            })}
          </ul>
        </div>
      </section>

      <CtaBand />
      <OtherServices title="Serviços" />
    </>
  )
}
