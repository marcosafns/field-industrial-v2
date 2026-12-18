import { about, compliance, concept, media } from '../../data/content'
import { Fade, Headline, ImageSlot, SectionRule } from '../ui/primitives'

export function About({ index }: { index: string }) {
  return (
    <section id="empresa" className="relative bg-ink py-24 sm:py-32 lg:py-40">
      <div className="shell">
        <SectionRule index={index} label={about.kicker} right={about.stamp} />

        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Coluna editorial */}
          <div className="lg:col-span-7">
            <h2 className="text-white">
              <Headline lines={about.headline} size="clamp(2.1rem, 4.6vw, 4.25rem)" />
            </h2>

            <Fade className="mt-9 max-w-[44rem]">
              <p className="lede text-silver-300">{about.text}</p>
            </Fade>

            {/* Conformidade — carimbo técnico */}
            <Fade className="mt-12">
              <span className="label-tech text-silver-400">Conformidade normativa</span>
              <ul className="mt-5 grid grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-3">
                {compliance.map((c) => (
                  <li key={c.code} className="border-t border-white/10 pt-3">
                    <span className="display block text-[15px] tracking-[0.06em] text-white">
                      {c.code}
                    </span>
                    <span className="mt-1 block text-[12.5px] leading-snug text-silver-300">
                      {c.desc}
                    </span>
                  </li>
                ))}
              </ul>
            </Fade>
          </div>

          {/* Coluna imagem — retrato do Fernando com o uniforme da Field (portfólio) */}
          <Fade className="lg:col-span-5">
            <ImageSlot image={media.about} className="aspect-[4/5] bevel-tr max-lg:aspect-[16/10]" />
          </Fade>
        </div>

        {/* Nascemos do campo */}
        <div className="mt-20 lg:mt-28">
          <div className="mb-8 flex items-center gap-5">
            <h3 className="label-tech text-accent">{concept.kicker}</h3>
            <span aria-hidden className="h-px flex-1 bg-white/10" />
          </div>
          <div className="grid gap-px border-t border-white/10 bg-white/8 sm:grid-cols-2 lg:grid-cols-4">
            {concept.items.map((p, i) => (
              <Fade key={p.title} as="article" className="group relative h-full bg-ink px-6 pt-8 pb-9 transition-colors duration-500 hover:bg-graphite-2 sm:px-7">
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-[700ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                />
                <span aria-hidden className="label-tech text-silver-400">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h4 className="display-tight mt-5 text-[1.15rem] text-white">{p.title}</h4>
                <p className="mt-3 text-[14px] leading-relaxed text-silver-300">{p.desc}</p>
              </Fade>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
