import { media, PRIOR_EXPERIENCE_NOTE } from '../../data/content'
import { responsavel } from '../../data/responsavel'
import { Fade, Headline, SectionRule } from '../ui/primitives'
import { CtaBand, Note, OtherServices, PageHero } from './shared'

/** /responsavel-tecnico — slide "Quem assina" e trajetória do portfólio. */
export function ResponsavelPage() {
  const photo = media.fernando

  return (
    <>
      <PageHero
        eyebrow="Responsável técnico"
        title={responsavel.name}
        intro={responsavel.intro}
        aside={
          photo && (
            <img
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              fetchPriority="high"
              decoding="async"
              className="aspect-square w-full max-w-[22rem] border border-white/12 object-cover object-top bevel-tr"
            />
          )
        }
      />

      {/* Quem assina */}
      <section className="relative bg-ink py-20 sm:py-28">
        <div className="shell">
          <SectionRule label={responsavel.career.kicker} />
          <h2 className="text-white">
            <Headline lines={responsavel.career.headline} size="clamp(2rem, 4.2vw, 3.6rem)" />
          </h2>

          <ol className="relative mt-14 grid gap-10 sm:mt-20 lg:grid-cols-4 lg:gap-8">
            <span
              aria-hidden
              className="absolute top-0 bottom-0 left-[7px] w-px bg-white/10 lg:top-[7px] lg:right-0 lg:bottom-auto lg:left-0 lg:h-px lg:w-full"
            />
            {responsavel.career.items.map((t) => (
              <Fade key={t.org} as="li" className="relative pl-9 lg:pt-9 lg:pl-0">
                <span
                  aria-hidden
                  className="absolute top-[2px] left-0 grid h-[15px] w-[15px] place-items-center border border-accent bg-ink lg:top-0"
                >
                  <span className="h-[5px] w-[5px] bg-accent" />
                </span>
                <span
                  className="display block text-accent"
                  style={{ fontSize: '1.35rem', fontVariationSettings: "'wdth' 112" }}
                >
                  {t.period}
                </span>
                <h3 className="mt-2 text-[16px] font-semibold text-white">{t.org}</h3>
              </Fade>
            ))}
          </ol>
          <Note>{PRIOR_EXPERIENCE_NOTE}</Note>
        </div>
      </section>

      {/* Trajetória */}
      <section className="relative bg-navy-900 py-20 sm:py-28">
        <div aria-hidden className="grid-field absolute inset-0 opacity-[0.22]" />
        <div className="shell relative">
          <SectionRule label={responsavel.trajectory.kicker} />
          <ul className="grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {responsavel.trajectory.items.map((p, i) => (
              <Fade key={p.title} as="li" className="relative bg-navy-900 px-6 pt-8 pb-9 sm:px-7">
                <span aria-hidden className="label-tech text-accent">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="display-tight mt-5 text-[1.15rem] text-white">{p.title}</h3>
                {p.desc && <p className="mt-3 text-[14px] leading-relaxed text-silver-300">{p.desc}</p>}
              </Fade>
            ))}
          </ul>
          <Note>{PRIOR_EXPERIENCE_NOTE}</Note>
        </div>
      </section>

      <CtaBand />
      <OtherServices title="Serviços" />
    </>
  )
}
