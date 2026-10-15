import { useId } from 'react'
import {
  BEVEL,
  FIELD_AT,
  FIELD_GLYPHS,
  INDUSTRIAL_WEIGHT,
  LOCKUP_H,
  LOCKUP_VIEWBOX,
  LOCKUP_W,
  LOGO_TONES,
  MARK_SCALE,
  MARK_VIEWBOX,
  PLATE_BACK,
  PLATE_FRONT,
  PLATE_GRADIENTS,
  RULES,
} from './geometry'
import { INDUSTRIAL_GLYPHS, TAGLINE_GLYPHS } from './glyphs'

/** id único e válido dentro de `url(#…)` */
function useSvgId(prefix: string) {
  return prefix + useId().replace(/[^a-zA-Z0-9_-]/g, '')
}

export function PlateGradient({ id, plate }: { id: string; plate: keyof typeof PLATE_GRADIENTS }) {
  const g = PLATE_GRADIENTS[plate]
  return (
    <linearGradient
      id={id}
      gradientUnits="userSpaceOnUse"
      x1={g.from[0]}
      y1={g.from[1]}
      x2={g.to[0]}
      y2={g.to[1]}
    >
      {g.stops.map((c, i) => (
        <stop key={c} offset={i / (g.stops.length - 1)} stopColor={c} />
      ))}
    </linearGradient>
  )
}

/** Brilho e sombra das arestas, recortados pela própria placa. */
export function PlateBevel({ clip, lit, shade }: { clip: string; lit: string; shade: string }) {
  return (
    <g clipPath={`url(#${clip})`} fill="none" strokeWidth={11} strokeLinejoin="round" strokeLinecap="round">
      <path d={lit} stroke="#d5e0e8" strokeOpacity={0.55} />
      <path d={shade} stroke="#000" strokeOpacity={0.4} />
    </g>
  )
}

/** As duas placas, em coordenadas do símbolo. */
function MarkArt({ variant }: { variant: 'brand' | 'mono' }) {
  const id = useSvgId('fm')

  if (variant === 'mono') {
    return (
      <g fill="currentColor">
        <path d={PLATE_BACK} fillOpacity={0.55} />
        <path d={PLATE_FRONT} />
      </g>
    )
  }

  return (
    <g>
      <defs>
        <PlateGradient id={`${id}-b`} plate="back" />
        <PlateGradient id={`${id}-f`} plate="front" />
        <clipPath id={`${id}-cb`}>
          <path d={PLATE_BACK} />
        </clipPath>
        <clipPath id={`${id}-cf`}>
          <path d={PLATE_FRONT} />
        </clipPath>
      </defs>
      <path d={PLATE_BACK} fill={`url(#${id}-b)`} />
      <PlateBevel clip={`${id}-cb`} lit={BEVEL.backLit} shade={BEVEL.backShade} />
      <path d={PLATE_FRONT} fill={`url(#${id}-f)`} />
      <PlateBevel clip={`${id}-cf`} lit={BEVEL.frontLit} shade={BEVEL.frontShade} />
    </g>
  )
}

type MarkProps = {
  className?: string
  /** 'brand' = naval + aço · 'mono' = uma cor só */
  variant?: 'brand' | 'mono'
  title?: string
}

/** Só o símbolo — as duas placas. */
export function FieldMark({ className, variant = 'brand', title }: MarkProps) {
  return (
    <svg
      viewBox={MARK_VIEWBOX}
      className={className}
      role={title ? 'img' : 'presentation'}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <MarkArt variant={variant} />
    </svg>
  )
}

/**
 * Logotipo completo, num único SVG em vetor puro: a proporção entre
 * símbolo, FIELD e INDUSTRIAL é a da arte original, em qualquer tamanho.
 */
export function FieldLogo({
  height = '3rem',
  className = '',
  tone = 'light',
  tagline = false,
  title = 'Field Industrial',
}: {
  /** Altura do lockup (= altura do símbolo). A largura acompanha a proporção. */
  height?: string
  className?: string
  /** 'light' = sobre fundo escuro · 'dark' = sobre fundo claro */
  tone?: keyof typeof LOGO_TONES
  /** Inclui "Turning challenges into opportunities" sob o INDUSTRIAL. */
  tagline?: boolean
  title?: string
}) {
  const c = LOGO_TONES[tone]

  return (
    <svg
      viewBox={LOCKUP_VIEWBOX}
      className={`block shrink-0 ${className}`}
      style={{ height, width: 'auto', aspectRatio: `${LOCKUP_W} / ${LOCKUP_H}` }}
      role="img"
      aria-label={title}
    >
      <g transform={`scale(${MARK_SCALE})`}>
        <MarkArt variant="brand" />
      </g>

      <g transform={`translate(${FIELD_AT[0]} ${FIELD_AT[1]})`} fill={c.field}>
        {FIELD_GLYPHS.map((g) => (
          <path key={g.d} d={g.d} />
        ))}
      </g>

      <g fill={c.rule}>
        <rect x={RULES.left[0]} y={RULES.y} width={RULES.left[1] - RULES.left[0]} height={RULES.h} />
        <rect x={RULES.right[0]} y={RULES.y} width={RULES.right[1] - RULES.right[0]} height={RULES.h} />
      </g>
      <path
        d={INDUSTRIAL_GLYPHS.join('')}
        fill={c.industrial}
        stroke={c.industrial}
        strokeWidth={INDUSTRIAL_WEIGHT}
      />

      {tagline && (
        <g>
          <path d={TAGLINE_GLYPHS.before + TAGLINE_GLYPHS.after} fill={c.tagline} />
          <path d={TAGLINE_GLYPHS.into} fill={c.into} />
        </g>
      )}
    </svg>
  )
}
