import { caseMeta, type CaseEntry, type CasePage as CasePageData } from '../../data/cases'
import { SCOPE_ILLUSTRATION_NOTE } from '../../data/content'
import { Fade } from '../ui/primitives'
import { BlockTitle, CtaBand, Note, OtherServices, PageHero } from './shared'

function Entry({ entry, showTitle }: { entry: CaseEntry; showTitle: boolean }) {
  return (
    <article id={entry.id} className="scroll-mt-24">
      {showTitle && (
        <header className="mb-12">
          <span className="label-tech text-silver-300">{caseMeta(entry)}</span>
          <h2
            className="display-tight mt-4 text-white"
            style={{ fontSize: 'clamp(1.5rem, 3vw, 2.4rem)' }}
          >
            {entry.title}
          </h2>
        </header>
      )}

      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <Fade>
          <BlockTitle>Desafio</BlockTitle>
          <p className="lede text-silver-200">{entry.challenge}</p>
        </Fade>
        <Fade>
          <BlockTitle>Solução</BlockTitle>
          <p className="text-[15.5px] leading-relaxed text-silver-300">{entry.solution}</p>
        </Fade>
      </div>

      {/* Números em destaque */}
      <ul
        className={`mt-14 grid gap-px border-y border-white/10 bg-white/8 ${
          entry.numbers.length >= 3 ? 'sm:grid-cols-3' : entry.numbers.length === 2 ? 'sm:grid-cols-2' : ''
        }`}
      >
        {entry.numbers.map((n) => (
          <Fade key={n.value} as="li" className="bg-ink px-1 py-7 sm:px-7">
            {n.pre && <span className="block text-[14px] text-silver-300">{n.pre}</span>}
            <span
              className="display block text-white"
              style={{ fontSize: 'clamp(1.9rem, 3.6vw, 3rem)', fontVariationSettings: "'wdth' 106" }}
            >
              {n.value}
            </span>
            {n.label && <span className="mt-2 block text-[14px] text-silver-300">{n.label}</span>}
          </Fade>
        ))}
      </ul>

      <Fade className="mt-14">
        <BlockTitle>Entregas</BlockTitle>
        <ul className="flex flex-wrap gap-3">
          {entry.deliverables.map((d) => (
            <li
              key={d}
              className="flex items-center gap-3 border border-white/15 bg-graphite/60 px-4 py-3 text-[14px] text-silver-100"
            >
              <span aria-hidden className="h-1 w-1 shrink-0 bg-accent" />
              {d}
            </li>
          ))}
        </ul>
      </Fade>

      {/* Imagens do portfólio — aparecem quando forem adicionadas */}
      {entry.images.length > 0 && (
        <Fade className="mt-14">
          <div className="grid gap-4 sm:grid-cols-2">
            {entry.images.map((img) => (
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
          {entry.scopeIllustrations && <Note>{SCOPE_ILLUSTRATION_NOTE}</Note>}
        </Fade>
      )}
    </article>
  )
}

export function CasePage({ page }: { page: CasePageData }) {
  const single = page.entries.length === 1

  return (
    <>
      <PageHero eyebrow="Cases" eyebrowHref="/cases" title={page.h1}>
        {single && (
          <p className="label-tech mt-8 text-silver-300">{caseMeta(page.entries[0])}</p>
        )}
      </PageHero>

      <section className="relative bg-ink py-20 sm:py-28">
        <div className="shell flex flex-col gap-24">
          {page.entries.map((e) => (
            <Entry key={e.id} entry={e} showTitle={!single} />
          ))}
        </div>
      </section>

      <CtaBand />
      <OtherServices title="Serviços" />
    </>
  )
}
