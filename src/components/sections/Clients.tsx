import { clients, clientsSection } from '../../data/content'

function LogoList({ copy }: { copy?: boolean }) {
  return (
    <ul
      className="flex shrink-0 items-center gap-12 pr-12 sm:gap-20 sm:pr-20"
      {...(copy ? { 'aria-hidden': true } : {})}
    >
      {clients.map((c) => (
        <li key={c.name} className="shrink-0">
          <img
            src={c.logo}
            alt={copy ? '' : c.name}
            loading="lazy"
            decoding="async"
            className="h-9 w-auto object-contain opacity-80 grayscale transition-[opacity,filter] duration-500 hover:opacity-100 hover:grayscale-0 sm:h-10 lg:opacity-55"
          />
        </li>
      ))}
    </ul>
  )
}

export function Clients() {
  return (
    <section className="marquee relative overflow-hidden border-y border-navy-900/10 bg-paper-2 py-16 sm:py-20">
      <div className="shell">
        <div className="flex items-center gap-5">
          <h2 className="label-tech text-accent-700">{clientsSection.title}</h2>
          <span aria-hidden className="h-px flex-1 bg-navy-900/12" />
        </div>
      </div>

      <div className="relative mt-12">
        {/* esmaecimento nas bordas */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 sm:w-32"
          style={{ background: 'linear-gradient(90deg, #EAECEF, transparent)' }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 sm:w-32"
          style={{ background: 'linear-gradient(270deg, #EAECEF, transparent)' }}
        />

        {/* 8 logos + a cópia do loop, escondida dos leitores de tela */}
        <div className="marquee-track flex w-max">
          <LogoList />
          <LogoList copy />
        </div>
      </div>
    </section>
  )
}
