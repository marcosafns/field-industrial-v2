import { metrics } from '../../data/content'
import { useCounter } from '../../lib/hooks'

function Metric({ value, prefix, suffix, label, note }: (typeof metrics)[number]) {
  const [ref, n] = useCounter<HTMLDivElement>(value)

  return (
    <div
      ref={ref}
      className="group relative flex flex-col justify-between gap-4 border-t border-white/10 pt-5 sm:gap-6 sm:pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8 lg:first:border-l-0 lg:first:pl-0"
    >
      <span
        aria-hidden
        className="absolute -top-px left-0 h-px w-0 bg-accent transition-[width] duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-full lg:hidden"
      />
      <div>
        {/* O HTML pré-renderizado já traz o número final */}
        <span
          className="display block text-white tabular-nums"
          style={{ fontSize: 'clamp(2.5rem, 6vw, 5.25rem)', fontVariationSettings: "'wdth' 108" }}
        >
          {prefix && <span className="text-accent">{prefix}</span>}
          {n}
          {suffix && <span className="text-accent">{suffix}</span>}
        </span>
        <span className="mt-2 block text-[15px] font-medium text-silver-100 sm:mt-3">{label}</span>
      </div>
      <span className="text-[13px] leading-relaxed text-silver-300">{note}</span>
    </div>
  )
}

export function Metrics() {
  return (
    <section className="relative border-y border-white/8 bg-graphite py-14 sm:py-20">
      <div aria-hidden className="grid-field absolute inset-0 opacity-[0.35]" />
      <div className="shell relative">
        <div className="mb-8 flex items-center gap-5 sm:mb-14">
          <span className="label-tech text-accent">Experiência comprovada</span>
          <span aria-hidden className="h-px flex-1 bg-white/10" />
        </div>

        {/* 2 × 2 no celular, 4 colunas no desktop */}
        <div className="grid grid-cols-2 gap-x-5 gap-y-8 lg:grid-cols-4 lg:gap-0">
          {metrics.map((m) => (
            <Metric key={m.label} {...m} />
          ))}
        </div>
      </div>
    </section>
  )
}
