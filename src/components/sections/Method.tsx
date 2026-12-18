import { method } from '../../data/content'
import { Fade, Headline, SectionRule } from '../ui/primitives'

/** Como trabalhamos — 4 etapas em linha (desktop) ou em lista (celular). */
export function Method({ index }: { index: string }) {
  return (
    <section id="metodo" className="relative bg-ink py-24 sm:py-32 lg:py-40">
      <div aria-hidden className="grid-field absolute inset-0 opacity-[0.2]" />

      <div className="shell relative">
        <SectionRule index={index} label={method.kicker} />

        <h2 className="text-white">
          <Headline lines={method.headline} size="clamp(2rem, 4.2vw, 3.9rem)" />
        </h2>

        <ol className="relative mt-14 grid gap-4 sm:mt-20 lg:grid-cols-4 lg:gap-6">
          {/* linha guia ligando as etapas (desktop) */}
          <span aria-hidden className="absolute top-0 left-0 hidden h-px w-full bg-accent/60 lg:block" />

          {method.steps.map((title, i) => (
            <Fade
              key={title}
              as="li"
              className="group relative flex items-center gap-5 border border-white/12 bg-graphite-2/92 p-6 transition-colors duration-500 hover:border-accent/50 lg:flex-col lg:items-start lg:gap-0 lg:p-8"
            >
              <span
                aria-hidden
                className="absolute top-0 left-0 h-px w-0 bg-accent transition-[width] duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-full"
              />
              <span
                className="display shrink-0 text-accent"
                style={{
                  fontSize: 'clamp(2.25rem, 4vw, 3.75rem)',
                  fontVariationSettings: "'wdth' 118",
                  fontWeight: 700,
                  lineHeight: 1,
                }}
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="display-tight text-[1.2rem] text-white lg:mt-8 lg:text-[1.45rem]">
                {title}
              </h3>
            </Fade>
          ))}
        </ol>
      </div>
    </section>
  )
}
