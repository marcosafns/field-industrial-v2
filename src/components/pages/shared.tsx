import type { ReactNode } from 'react'
import { company, contact, cta } from '../../data/content'
import { services } from '../../data/servicos'
import { ActionLink, ArrowIcon, Fade, Headline } from '../ui/primitives'

/** Abertura das páginas internas: rótulo, H1 e texto de abertura. */
export function PageHero({
  eyebrow,
  eyebrowHref,
  title,
  intro,
  children,
  aside,
}: {
  eyebrow: string
  eyebrowHref?: string
  title: string
  intro?: string
  children?: ReactNode
  /** Coluna lateral (ex.: retrato) */
  aside?: ReactNode
}) {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-navy-800 via-navy-900 to-ink">
      <div aria-hidden className="grid-field absolute inset-0 -z-10 opacity-[0.22]" />
      <svg
        aria-hidden
        viewBox="0 0 400 900"
        preserveAspectRatio="xMaxYMid slice"
        className="pointer-events-none absolute top-0 right-0 -z-10 hidden h-full w-[40%] lg:block"
        fill="none"
      >
        <path d="M40 -60 L400 450 L40 960" stroke="#EF5A18" strokeOpacity="0.5" strokeWidth="1.5" />
        <path d="M120 -60 L480 450 L120 960" stroke="#8B95A1" strokeOpacity="0.16" strokeWidth="1" />
      </svg>

      <div
        className={`shell pt-[calc(var(--header-h-top)+3rem)] pb-14 sm:pt-[calc(var(--header-h-top)+4.5rem)] sm:pb-20 ${
          aside ? 'grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-16' : ''
        }`}
      >
        {aside && <div className="lg:order-2 lg:col-span-4">{aside}</div>}
        <div className={aside ? 'lg:order-1 lg:col-span-8' : 'max-w-[60rem]'}>
          <span className="label-tech flex items-center gap-3 text-silver-300">
            <span aria-hidden className="h-px w-8 bg-accent" />
            {eyebrowHref ? (
              <a href={eyebrowHref} className="transition-colors hover:text-white">
                {eyebrow}
              </a>
            ) : (
              eyebrow
            )}
          </span>
          <h1
            className="display mt-7 text-white"
            style={{ fontSize: 'clamp(2rem, 5vw, 4.25rem)', lineHeight: 1.02 }}
          >
            {title}
          </h1>
          {intro && <p className="lede mt-8 max-w-[48rem] text-silver-300">{intro}</p>}
          {children}
        </div>
      </div>
    </section>
  )
}

/** Faixa final de toda página: "Solicitar orçamento pelo WhatsApp". */
export function CtaBand() {
  return (
    <section className="relative overflow-hidden bg-ink py-20 sm:py-28">
      <div className="shell">
        <Fade>
          <div className="relative overflow-hidden bg-navy-900 px-7 py-10 bevel-tr sm:px-12 sm:py-14">
            <div aria-hidden className="grid-field absolute inset-0 opacity-30" />
            <div aria-hidden className="absolute inset-y-0 left-0 w-1 bg-accent" />
            <div className="relative flex flex-col gap-8">
              <div>
                <h2 className="text-white">
                  <Headline lines={contact.headline} size="clamp(1.6rem, 3.4vw, 2.75rem)" />
                </h2>
                <p className="mt-5 max-w-[36rem] text-[15px] leading-relaxed text-silver-300">
                  {contact.text}
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <ActionLink href={company.whatsapp} external icon="whatsapp" className="justify-center">
                  {cta.whatsapp}
                </ActionLink>
                <ActionLink
                  href={`mailto:${company.email}`}
                  variant="ghost"
                  className="justify-center text-white"
                >
                  {cta.email}
                </ActionLink>
              </div>
            </div>
          </div>
        </Fade>
      </div>
    </section>
  )
}

/** Links para os serviços (exceto o atual). */
export function OtherServices({ current, title = 'Outros serviços' }: { current?: string; title?: string }) {
  const list = services.filter((s) => s.slug !== current)
  return (
    <section className="relative border-t border-white/8 bg-ink pb-24 sm:pb-32">
      <div className="shell pt-16 sm:pt-20">
        <div className="mb-8 flex items-center gap-5">
          <h2 className="label-tech text-accent">{title}</h2>
          <span aria-hidden className="h-px flex-1 bg-white/10" />
        </div>
        <ul className="grid gap-px bg-white/8 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((s) => (
            <li key={s.slug} className="bg-ink">
              <a
                href={s.path}
                className="group flex h-full items-start justify-between gap-4 px-6 py-6 transition-colors duration-500 hover:bg-graphite-2"
              >
                <span className="display-tight text-[1.05rem] text-white">{s.name}</span>
                <ArrowIcon className="mt-2 h-[9px] w-[15px] shrink-0 text-accent transition-transform duration-500 group-hover:translate-x-1" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** Título de bloco dentro das páginas internas. */
export function BlockTitle({ children, tone = 'dark' }: { children: ReactNode; tone?: 'dark' | 'light' }) {
  return (
    <div className="mb-8 flex items-center gap-5">
      <h2 className={`label-tech ${tone === 'dark' ? 'text-accent' : 'text-accent-700'}`}>{children}</h2>
      <span aria-hidden className={`h-px flex-1 ${tone === 'dark' ? 'bg-white/10' : 'bg-navy-900/12'}`} />
    </div>
  )
}

/** Nota em destaque discreto (ex.: experiência anterior à Field). */
export function Note({ children }: { children: ReactNode }) {
  return (
    <p className="mt-6 flex items-start gap-3 text-[13px] leading-relaxed text-silver-300">
      <span aria-hidden className="mt-[7px] h-1 w-1 shrink-0 bg-accent" />
      {children}
    </p>
  )
}
