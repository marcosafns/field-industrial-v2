import { philosophy, segments } from '../../data/content'
import { Fade, Headline, SectionRule } from '../ui/primitives'

/** Missão, visão e valores + segmentos atendidos. */
export function Philosophy({ index }: { index: string }) {
  return (
    <section id="filosofia" className="relative bg-navy-900 py-24 sm:py-32 lg:py-40">
      <div aria-hidden className="grid-field absolute inset-0 opacity-[0.22]" />

      <div className="shell relative">
        <SectionRule index={index} label={philosophy.kicker} />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <h2 className="text-white lg:col-span-4">
            <Headline lines={philosophy.headline} size="clamp(1.9rem, 3.6vw, 3.1rem)" />
          </h2>

          {/* Missão · Visão */}
          <div className="grid gap-px bg-white/10 sm:grid-cols-2 lg:col-span-8">
            {philosophy.cards.map((c) => (
              <Fade
                key={c.label}
                as="article"
                className="group relative h-full bg-navy-900 px-6 pt-8 pb-9 transition-colors duration-500 hover:bg-navy-800 sm:px-8"
              >
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                />
                <h3 className="display text-[1.05rem] tracking-[0.14em] text-white uppercase">
                  {c.label}
                </h3>
                <p className="mt-4 text-[15px] leading-relaxed text-silver-200">{c.text}</p>
              </Fade>
            ))}
          </div>
        </div>

        {/* Valores */}
        <div className="mt-20 border-t border-white/10 pt-12 sm:mt-24">
          <h3 className="label-tech text-silver-300">Nossos valores</h3>
          <ul className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-5">
            {philosophy.values.map((v, i) => (
              <Fade key={v} as="li" className="flex gap-4 border-t border-white/10 pt-5">
                <span aria-hidden className="label-tech mt-1 shrink-0 text-accent">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="text-[15px] font-medium leading-snug text-white">{v}</span>
              </Fade>
            ))}
          </ul>
        </div>

        {/* Segmentos atendidos */}
        <div className="mt-16 border-t border-white/10 pt-10">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-4">
            <h3 className="label-tech mr-2 text-silver-300">Segmentos</h3>
            <ul className="flex flex-wrap gap-3">
              {segments.map((s) => (
                <li
                  key={s}
                  className="border border-white/15 px-4 py-2 text-[13px] text-silver-200 transition-colors duration-400 hover:border-accent/60 hover:text-white"
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
