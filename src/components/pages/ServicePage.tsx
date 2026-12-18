import { casePageBySlug } from '../../data/cases'
import { company, cta, PRIOR_EXPERIENCE_NOTE } from '../../data/content'
import type { Service, ServiceBlock } from '../../data/servicos'
import { ActionLink, ArrowIcon, Fade } from '../ui/primitives'
import { BlockTitle, CtaBand, Note, OtherServices, PageHero } from './shared'

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-3">
      {items.map((it) => (
        <li key={it} className="flex items-start gap-3 text-[15px] leading-relaxed text-silver-200">
          <span aria-hidden className="mt-[11px] h-px w-3 shrink-0 bg-accent" />
          {it}
        </li>
      ))}
    </ul>
  )
}

function Block({ block }: { block: ServiceBlock }) {
  switch (block.kind) {
    case 'groups':
      return (
        <Fade>
          <BlockTitle>{block.title}</BlockTitle>
          <div className="grid gap-px bg-white/8 md:grid-cols-3">
            {block.groups.map((g) => (
              <div key={g.title} className="bg-ink p-6 sm:p-7">
                <h3 className="display-tight text-[1.1rem] text-white">{g.title}</h3>
                <span aria-hidden className="mt-4 mb-5 block h-px w-10 bg-accent" />
                <ul className="flex flex-col gap-2.5">
                  {g.items.map((it) => (
                    <li key={it} className="text-[14px] leading-relaxed text-silver-300">
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Fade>
      )
    case 'list':
      return (
        <Fade>
          <BlockTitle>{block.title}</BlockTitle>
          <Bullets items={block.items} />
        </Fade>
      )
    case 'text':
      return (
        <Fade>
          <BlockTitle>{block.title}</BlockTitle>
          <p
            className="display-tight border-l-2 border-accent pl-5 text-white"
            style={{ fontSize: 'clamp(1.2rem, 2.2vw, 1.7rem)' }}
          >
            {block.text}
          </p>
        </Fade>
      )
    case 'experience':
      return (
        <Fade>
          <BlockTitle>{block.title}</BlockTitle>
          <Bullets items={block.items} />
          <Note>{PRIOR_EXPERIENCE_NOTE}</Note>
        </Fade>
      )
  }
}

export function ServicePage({ service }: { service: Service }) {
  const related = service.related
    .map((r) => ({ ...r, page: casePageBySlug[r.page] }))
    .filter((r) => r.page)

  const hasAside = Boolean(service.receives || service.norms?.length)

  return (
    <>
      <PageHero eyebrow="Serviços" eyebrowHref="/#servicos" title={service.h1} intro={service.intro}>
        <div className="mt-9">
          <ActionLink href={company.whatsapp} external icon="whatsapp">
            {cta.whatsapp}
          </ActionLink>
        </div>
      </PageHero>

      {service.pitch && (
        <section className="bg-accent">
          <div className="shell py-10 sm:py-12">
            <p
              className="display-tight max-w-[52rem] text-white"
              style={{ fontSize: 'clamp(1.2rem, 2.4vw, 1.9rem)' }}
            >
              {service.pitch}
            </p>
          </div>
        </section>
      )}

      <section className="relative bg-ink py-20 sm:py-28">
        <div className="shell">
          <div className={`grid gap-16 ${hasAside ? 'lg:grid-cols-12 lg:gap-16' : ''}`}>
            {service.blocks.length > 0 && (
              <div className={`flex flex-col gap-16 ${hasAside ? 'lg:col-span-8' : ''}`}>
                {service.blocks.map((b) => (
                  <Block key={b.title} block={b} />
                ))}
              </div>
            )}

            {hasAside && (
              <aside
                className={`flex flex-col gap-10 ${
                  service.blocks.length > 0 ? 'lg:col-span-4' : 'lg:col-span-12 lg:grid lg:grid-cols-2 lg:gap-16'
                }`}
              >
                {service.receives && (
                  <Fade>
                    <div className="relative border border-white/12 bg-graphite/70 p-7 bevel-tr sm:p-8">
                      <span aria-hidden className="absolute inset-y-0 left-0 w-1 bg-accent" />
                      <h2 className="label-tech text-accent">O que você recebe</h2>
                      <p className="mt-4 text-[15.5px] leading-relaxed text-silver-100">
                        {service.receives}
                      </p>
                    </div>
                  </Fade>
                )}
                {service.norms && service.norms.length > 0 && (
                  <Fade>
                    <BlockTitle>Normas de referência</BlockTitle>
                    <ul className="flex flex-wrap gap-2.5">
                      {service.norms.map((n) => (
                        <li
                          key={n}
                          className="border border-white/15 px-3.5 py-1.5 text-[13px] tracking-[0.02em] text-silver-200"
                        >
                          {n}
                        </li>
                      ))}
                    </ul>
                  </Fade>
                )}
              </aside>
            )}
          </div>

          {/* Imagens reais do portfólio — aparecem quando forem adicionadas */}
          {service.images.length > 0 && (
            <Fade className="mt-16">
              <div className="grid gap-4 sm:grid-cols-2">
                {service.images.map((img) => (
                  <img
                    key={img.src}
                    src={img.src}
                    alt={img.alt}
                    width={img.width}
                    height={img.height}
                    loading="lazy"
                    decoding="async"
                    className="h-auto w-full border border-white/10 bg-graphite-2"
                  />
                ))}
              </div>
              {service.imagesNote && <Note>{service.imagesNote}</Note>}
            </Fade>
          )}

          {related.length > 0 && (
            <div className="mt-20">
              <BlockTitle>Cases relacionados</BlockTitle>
              <ul className="grid gap-px bg-white/8 sm:grid-cols-2">
                {related.map((r) => (
                  <Fade key={r.label} as="li" className="bg-ink">
                    <a
                      href={r.anchor ? `${r.page.path}#${r.anchor}` : r.page.path}
                      className="group flex h-full items-start justify-between gap-6 p-6 transition-colors duration-500 hover:bg-graphite-2 sm:p-7"
                    >
                      <span>
                        <span className="display-tight block text-[1.15rem] text-white">{r.label}</span>
                        {r.detail && (
                          <span className="mt-2 block text-[14px] leading-relaxed text-silver-300">
                            {r.detail}
                          </span>
                        )}
                      </span>
                      <ArrowIcon className="mt-2 h-[9px] w-[15px] shrink-0 text-accent transition-transform duration-500 group-hover:translate-x-1" />
                    </a>
                  </Fade>
                ))}
              </ul>
            </div>
          )}

          {service.footnote && (
            <Fade className="mt-14">
              <p className="text-[14.5px] text-silver-300">{service.footnote}</p>
            </Fade>
          )}
        </div>
      </section>

      <CtaBand />
      <OtherServices current={service.slug} />
    </>
  )
}
