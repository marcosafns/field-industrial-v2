import { motion, useScroll, useTransform } from 'motion/react'
import type { CSSProperties, ReactNode } from 'react'
import { useRef } from 'react'
import type { Img } from '../../data/content'
import { FieldMark } from '../brand/FieldMark'

/* ------------------------------------------------------------------
   Fade — entrada só de opacidade, 0,3 s (ver lib/reveal.ts).
   O conteúdo já vem visível no HTML.
   ------------------------------------------------------------------ */

export function Fade({
  children,
  className = '',
  style,
  as: Tag = 'div',
}: {
  children: ReactNode
  /** mantido por compatibilidade; a entrada agora é uniforme */
  delay?: number
  className?: string
  style?: CSSProperties
  as?: 'div' | 'li' | 'article'
}) {
  return (
    <Tag data-reveal="" className={className} style={style}>
      {children}
    </Tag>
  )
}

/** Trecho entre *asteriscos* recebe o acento laranja. */
export function Accent({ text }: { text: string }) {
  return (
    <>
      {text.split(/\*(.+?)\*/g).map((chunk, j) =>
        j % 2 === 1 ? (
          <span key={j} className="text-accent">
            {chunk}
          </span>
        ) : (
          <span key={j}>{chunk}</span>
        ),
      )}
    </>
  )
}

/* ------------------------------------------------------------------
   Título de seção

   As linhas vêm prontas do conteúdo, uma por entrada, para que a
   quebra seja uma decisão editorial e não um acidente de largura.
   ------------------------------------------------------------------ */

export function Headline({
  lines,
  className = '',
  size,
}: {
  lines: readonly string[]
  className?: string
  size: string
}) {
  return (
    <span data-reveal="" className={`display block ${className}`} style={{ fontSize: size }}>
      {lines.map((line, i) => (
        <span key={line} className="block">
          <Accent text={line} />
          {i < lines.length - 1 && ' '}
        </span>
      ))}
    </span>
  )
}

/* ------------------------------------------------------------------
   Régua de seção — a "divisória" técnica que separa os capítulos
   ------------------------------------------------------------------ */

export function SectionRule({
  index,
  label,
  tone = 'dark',
  right,
}: {
  index?: string
  label: string
  tone?: 'dark' | 'light'
  right?: string
}) {
  const line = tone === 'dark' ? 'bg-white/12' : 'bg-navy-900/12'
  const dim = tone === 'dark' ? 'text-silver-300' : 'text-steel'

  return (
    <div className="flex items-center gap-5 pb-10 sm:gap-8 sm:pb-14">
      {index && (
        <>
          <span className={`label-tech shrink-0 ${tone === 'dark' ? 'text-accent' : 'text-accent-700'}`}>
            {index}
          </span>
          <span aria-hidden className={`h-px w-6 shrink-0 sm:w-10 ${line}`} />
        </>
      )}
      <span
        className={`label-tech shrink-0 ${
          !index ? (tone === 'dark' ? 'text-accent' : 'text-accent-700') : tone === 'dark' ? 'text-white' : 'text-navy-900'
        }`}
      >
        {label}
      </span>
      <span aria-hidden className={`h-px flex-1 ${line}`} />
      {right && <span className={`label-tech hidden shrink-0 sm:block ${dim}`}>{right}</span>}
    </div>
  )
}

/* ------------------------------------------------------------------
   Botão — chanfro no canto, preenchimento que sobe
   ------------------------------------------------------------------ */

export function ActionLink({
  href,
  children,
  variant = 'solid',
  className = '',
  external,
  icon = 'arrow',
}: {
  href: string
  children: ReactNode
  variant?: 'solid' | 'ghost'
  className?: string
  external?: boolean
  icon?: 'arrow' | 'whatsapp'
}) {
  const base =
    'group relative inline-flex items-center gap-3 overflow-hidden px-6 py-4 label-tech transition-colors duration-500 bevel-sm sm:px-7'

  const skin =
    variant === 'solid' ? 'bg-accent text-white' : 'border border-current/25 text-current'

  return (
    <a
      href={href}
      className={`${base} ${skin} ${className}`}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {variant === 'ghost' && (
        <span
          aria-hidden
          className="absolute inset-0 origin-bottom scale-y-0 bg-accent transition-transform duration-[550ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100"
        />
      )}
      {icon === 'whatsapp' && <WhatsAppIcon className="relative z-10 h-4 w-4 shrink-0" />}
      <span
        className={`relative z-10 transition-colors duration-300 ${
          variant === 'ghost' ? 'group-hover:text-white' : ''
        }`}
      >
        {children}
      </span>
      {icon === 'arrow' && (
        <span className="relative z-10 overflow-hidden">
          <ArrowIcon className="h-[9px] w-[15px] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1" />
        </span>
      )}
    </a>
  )
}

export function ArrowIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 10" className={className} fill="none" aria-hidden>
      <path d="M0 5h14M10 1l4 4-4 4" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

export function WhatsAppIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`fill-current ${className}`} aria-hidden>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91A9.85 9.85 0 0 0 12.04 2zm0 18.15h-.01a8.23 8.23 0 0 1-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24a8.2 8.2 0 0 1 5.83 2.42 8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.23 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.8-.23-.09-.39-.13-.56.12-.16.25-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28z" />
    </svg>
  )
}

export function SocialIcon({ name, className = '' }: { name: string; className?: string }) {
  const paths: Record<string, string> = {
    LinkedIn:
      'M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3V9zm7 0h3.8v1.7h.05c.53-.95 1.83-1.95 3.77-1.95C21.4 8.75 22 11 22 14v7h-4v-6.2c0-1.5-.03-3.4-2.1-3.4-2.1 0-2.4 1.6-2.4 3.3V21h-4V9z',
    Instagram:
      'M12 2.2c3.2 0 3.6 0 4.8.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s0 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58 0-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.21 15.58 2.2 15.2 2.2 12s0-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.21 8.8 2.2 12 2.2zm0 1.8c-3.15 0-3.5 0-4.74.07-.98.04-1.5.2-1.86.34-.47.18-.8.4-1.15.75-.35.35-.57.68-.75 1.15-.14.35-.3.88-.34 1.86C3.1 8.5 3.1 8.85 3.1 12s0 3.5.07 4.74c.04.98.2 1.5.34 1.86.18.47.4.8.75 1.15.35.35.68.57 1.15.75.35.14.88.3 1.86.34 1.24.06 1.6.07 4.74.07s3.5 0 4.74-.07c.98-.04 1.5-.2 1.86-.34.47-.18.8-.4 1.15-.75.35-.35.57-.68.75-1.15.14-.35.3-.88.34-1.86.06-1.24.07-1.6.07-4.74s0-3.5-.07-4.74c-.04-.98-.2-1.5-.34-1.86a3.1 3.1 0 0 0-.75-1.15 3.1 3.1 0 0 0-1.15-.75c-.35-.14-.88-.3-1.86-.34C15.5 4 15.15 4 12 4zm0 3.07a4.93 4.93 0 1 1 0 9.86 4.93 4.93 0 0 1 0-9.86zm0 8.13a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4zm6.28-8.33a1.15 1.15 0 1 1-2.3 0 1.15 1.15 0 0 1 2.3 0z',
    Facebook:
      'M13.5 21.9v-7.65h2.57l.38-2.98H13.5V9.37c0-.86.24-1.45 1.48-1.45h1.58V5.25c-.27-.04-1.2-.12-2.3-.12-2.27 0-3.82 1.39-3.82 3.93v2.2H7.86v2.99h2.58v7.65h3.06z',
  }
  return (
    <svg viewBox="0 0 24 24" className={`fill-current ${className}`} aria-hidden>
      <path d={paths[name]} />
    </svg>
  )
}

/* ------------------------------------------------------------------
   Figura com paralaxe contido (imagem maior que a moldura)
   ------------------------------------------------------------------ */

export function ParallaxFigure({
  image,
  className = '',
  strength = 60,
  priority,
}: {
  image: Img
  className?: string
  strength?: number
  priority?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [-strength, strength])

  return (
    <div ref={ref} className={`relative overflow-hidden bg-graphite-2 ${className}`}>
      <motion.img
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        style={{ y, height: `calc(100% + ${strength * 2}px)`, top: -strength }}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        className="absolute inset-x-0 w-full object-cover"
      />
    </div>
  )
}

/* ------------------------------------------------------------------
   Espaço de imagem

   Mostra a foto real quando ela existe. Sem foto, mostra o grafismo da
   marca (malha técnica, mira e símbolo) — nunca foto de banco ou de IA.
   ------------------------------------------------------------------ */

export function BrandPanel({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`relative overflow-hidden bg-gradient-to-br from-navy-800 via-navy-900 to-ink ${className}`}
    >
      <div className="grid-field absolute inset-0 opacity-40" />
      <svg
        viewBox="0 0 400 500"
        preserveAspectRatio="xMaxYMid slice"
        className="absolute inset-0 h-full w-full"
        fill="none"
      >
        <path d="M60 -40 L330 250 L60 540" stroke="#EF5A18" strokeOpacity="0.55" strokeWidth="1.5" />
        <path d="M140 -40 L410 250 L140 540" stroke="#8B95A1" strokeOpacity="0.18" strokeWidth="1" />
        <path d="M220 -40 L490 250 L220 540" stroke="#8B95A1" strokeOpacity="0.1" strokeWidth="1" />
      </svg>
      <FieldMark
        variant="mono"
        className="absolute top-1/2 left-[38%] h-[58%] w-auto -translate-x-1/2 -translate-y-1/2 text-white opacity-[0.07]"
      />
      <span className="absolute inset-6 border border-white/10" />
      <span className="absolute top-6 left-6 h-4 w-4 border-t border-l border-accent" />
      <span className="absolute right-6 bottom-6 h-4 w-4 border-r border-b border-accent" />
    </div>
  )
}

export function ImageSlot({
  image,
  className = '',
  strength = 44,
  priority,
}: {
  image: Img | null | undefined
  className?: string
  strength?: number
  priority?: boolean
}) {
  if (image) {
    return (
      <ParallaxFigure image={image} className={className} strength={strength} priority={priority} />
    )
  }
  return <BrandPanel className={className} />
}

/* ------------------------------------------------------------------
   Marca d'água numérica — profundidade tipográfica
   ------------------------------------------------------------------ */

export function GhostIndex({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <span
      aria-hidden
      className={`display pointer-events-none select-none leading-none ${className}`}
      style={{ fontVariationSettings: "'wdth' 125", fontWeight: 700 }}
    >
      {children}
    </span>
  )
}
