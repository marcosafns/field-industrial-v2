import { servicesSection } from '../../data/content'
import { services } from '../../data/servicos'
import { ArrowIcon, Fade, Headline, SectionRule } from '../ui/primitives'

/** Serviços — cada linha leva à página própria do serviço. */
export function Services({ index }: { index: string }) {
  return (
    <section id="servicos" className="relative overflow-hidden bg-ink py-24 sm:py-32 lg:py-40">
      <div aria-hidden className="grid-field absolute inset-0 opacity-[0.25]" />

      <div className="shell relative">
        <SectionRule index={index} label={servicesSection.kicker} />

        <h2 className="text-white">
          <Headline lines={servicesSection.headline} size="clamp(2rem, 4.2vw, 3.9rem)" />
        </h2>

        <ul className="mt-14 border-t border-white/10 sm:mt-20">
          {services.map((s, i) => (
            <Fade key={s.slug} as="li" className="border-b border-white/10">
              <a
                href={s.path}
                className="group relative grid gap-3 py-7 sm:grid-cols-[3rem_minmax(0,1fr)_auto] sm:gap-7 sm:py-9 lg:grid-cols-[3rem_minmax(0,0.9fr)_minmax(0,1.1fr)_auto] lg:items-start lg:gap-10"
              >
                <span
                  aria-hidden
                  className="absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-accent transition-transform duration-[700ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                />
                <span aria-hidden className="label-tech mt-2 text-accent">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3
                  className="display-tight text-white transition-colors duration-500"
                  style={{ fontSize: 'clamp(1.25rem, 2.1vw, 1.85rem)' }}
                >
                  {s.name}
                </h3>
                <p className="text-[14.5px] leading-relaxed text-silver-300 sm:col-start-2 lg:col-start-3 lg:row-start-1">
                  {s.summary}
                </p>
                <span
                  aria-hidden
                  className="mt-2 hidden h-10 w-10 place-items-center border border-white/15 text-white transition-colors duration-500 group-hover:border-accent group-hover:bg-accent sm:col-start-3 sm:row-start-1 sm:grid lg:col-start-4"
                >
                  <ArrowIcon className="h-[9px] w-[15px]" />
                </span>
              </a>
            </Fade>
          ))}
        </ul>

        <Fade className="mt-10">
          <p className="text-[14.5px] text-silver-300">{servicesSection.footnote}</p>
        </Fade>
      </div>
    </section>
  )
}
