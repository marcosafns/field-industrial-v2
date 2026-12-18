import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { company, cta, hero, media } from '../../data/content'
import { FieldMark } from '../brand/FieldMark'
import { Accent, ActionLink } from '../ui/primitives'

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.16])
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 130])
  const contentFade = useTransform(scrollYProgress, [0, 0.72], [1, 0])

  return (
    <section
      id="topo"
      ref={ref}
      className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden"
    >
      {/* Fundo: foto real da Field quando houver; até lá, o grafismo da marca */}
      {media.hero ? (
        <motion.div style={{ y: imageY, scale: imageScale }} className="absolute inset-0 -z-20">
          <img
            src={media.hero.src}
            alt={media.hero.alt}
            width={media.hero.width}
            height={media.hero.height}
            className="h-full w-full object-cover object-center"
            fetchPriority="high"
            decoding="async"
          />
        </motion.div>
      ) : (
        <div aria-hidden className="absolute inset-0 -z-20 bg-gradient-to-br from-navy-800 via-navy-900 to-ink">
          <svg
            viewBox="0 0 400 900"
            preserveAspectRatio="xMaxYMid slice"
            className="absolute top-0 right-0 h-full w-[70%] sm:w-[52%]"
            fill="none"
          >
            <path d="M40 -60 L400 450 L40 960" stroke="#EF5A18" strokeOpacity="0.55" strokeWidth="1.5" />
            <path d="M120 -60 L480 450 L120 960" stroke="#8B95A1" strokeOpacity="0.18" strokeWidth="1" />
            <path d="M200 -60 L560 450 L200 960" stroke="#8B95A1" strokeOpacity="0.1" strokeWidth="1" />
          </svg>
          <FieldMark
            variant="mono"
            className="absolute top-1/2 right-[6%] hidden h-[62%] w-auto -translate-y-1/2 text-white opacity-[0.06] lg:block"
          />
        </div>
      )}

      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            'linear-gradient(180deg, rgba(5,8,12,0.86) 0%, rgba(5,8,12,0.34) 32%, rgba(5,8,12,0.68) 66%, #05080C 100%)',
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            'linear-gradient(100deg, rgba(4,16,31,0.82) 0%, rgba(4,16,31,0.24) 46%, transparent 72%)',
        }}
      />
      <div aria-hidden className="grid-field absolute inset-0 -z-10 opacity-[0.18]" />

      {/* Conteúdo */}
      <motion.div
        style={{ y: contentY, opacity: contentFade }}
        className="shell relative pt-[calc(var(--header-h-top)+1.5rem)] pb-10 sm:pb-20"
      >
        <div className="max-w-[62rem]">
          <h1>
            <span className="label-tech flex items-center gap-3 text-silver-300">
              <span aria-hidden className="h-px w-8 bg-accent" />
              {hero.eyebrow}
            </span>{' '}
            <span
              className="display mt-6 block text-white sm:mt-9"
              style={{ fontSize: 'clamp(2.15rem, 5.4vw, 5.5rem)' }}
            >
              {hero.headline.map((line, i) => (
                <span key={line} className="block">
                  <Accent text={line} />
                  {i < hero.headline.length - 1 && ' '}
                </span>
              ))}
            </span>
          </h1>
        </div>

        <div className="mt-8 grid gap-8 border-t border-white/12 pt-7 sm:mt-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16 lg:pr-20">
          <div>
            <p className="lede max-w-[46rem] text-silver-300">{hero.body}</p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <ActionLink href={company.whatsapp} external icon="whatsapp" className="justify-center">
                {cta.whatsapp}
              </ActionLink>
              <ActionLink href="/cases" variant="ghost" className="justify-center text-white">
                {cta.cases}
              </ActionLink>
            </div>
          </div>

          <ul className="flex flex-wrap gap-x-8 gap-y-4 lg:flex-col lg:flex-nowrap">
            {hero.facts.map((f) => (
              <li
                key={f}
                className="border-l border-white/20 pl-4 text-[13px] whitespace-nowrap text-silver-200"
              >
                {f}
              </li>
            ))}
          </ul>
        </div>

        {/* Rodapé do herói */}
        <div className="mt-12 hidden items-center justify-between gap-6 sm:mt-16 sm:flex">
          <a href="#empresa" className="group flex items-center gap-4" aria-label="Rolar para a próxima seção">
            <span className="relative grid h-11 w-11 place-items-center overflow-hidden border border-white/20">
              <span
                aria-hidden
                className="absolute inset-0 origin-top scale-y-0 bg-accent transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100"
              />
              <svg viewBox="0 0 10 16" className="relative z-10 h-4 w-2.5" fill="none" aria-hidden>
                <path d="M5 0v14M1 10l4 4 4-4" stroke="currentColor" strokeWidth="1.3" />
              </svg>
            </span>
            <span className="label-tech text-silver-300 transition-colors group-hover:text-white">
              Conheça a Field
            </span>
          </a>

          <span className="label-tech hidden text-right text-silver-400 md:block">
            {company.signature}
          </span>
        </div>
      </motion.div>
    </section>
  )
}
