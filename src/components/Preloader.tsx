import { AnimatePresence, motion } from 'motion/react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { PlateBevel, PlateGradient } from './brand/FieldMark'
import {
  BEVEL,
  FIELD_AT,
  FIELD_GLYPHS,
  INDUSTRIAL_WEIGHT,
  LOCKUP_H,
  LOCKUP_VIEWBOX,
  LOCKUP_W,
  LOGO_TONES,
  MARK_H,
  MARK_SCALE,
  MARK_W,
  PLATE_BACK,
  PLATE_FRONT,
  PLATE_FRONT_SOLID,
  PLATE_LEVELS,
  RULES,
  SLOPE,
  SLOT,
  TAGLINE_BOX,
  slotBottom,
  slotCut,
  slotTop,
} from './brand/geometry'
import { INDUSTRIAL_GLYPHS, TAGLINE_GLYPHS } from './brand/glyphs'
import { hero } from '../data/content'

/* ------------------------------------------------------------------
   Abertura — a marca é construída, não apenas exibida, e termina
   exatamente no logotipo original.

   canteiro → traçado → montagem → corte do "F" → acabamento → assinatura

   Toda a coreografia deriva de um único progresso 0→1, então nada
   dessincroniza se a duração mudar.
   ------------------------------------------------------------------ */

const DURATION = 3400
/** Pausa na marca montada antes da cortina subir. */
const HOLD = 650

/** Janela [início, fim] de cada etapa, em fração do progresso. */
const T = {
  site: [0, 0.14],
  guides: [0.03, 0.22],
  traceBack: [0.06, 0.26],
  traceFront: [0.13, 0.33],
  fillBack: [0.28, 0.46],
  fillFront: [0.33, 0.51],
  cut: [0.5, 0.6],
  finish: [0.58, 0.72],
  camera: [0.62, 0.78],
  field: [0.72, 0.9],
  rules: [0.83, 0.91],
  industrial: [0.83, 0.94],
  tagline: [0.89, 0.985],
} as const

const STAGES: { at: number; label: string }[] = [
  { at: 0.0, label: 'Preparando canteiro' },
  { at: 0.06, label: 'Traçando estrutura' },
  { at: 0.28, label: 'Montando placas' },
  { at: 0.5, label: 'Cortando o perfil' },
  { at: 0.6, label: 'Aplicando acabamento' },
  { at: 0.72, label: 'Assinando a marca' },
  { at: 0.97, label: 'Pronto' },
]

const clamp01 = (t: number) => Math.max(0, Math.min(1, t))
const outCubic = (t: number) => 1 - (1 - t) ** 3
const inOutCubic = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2)
/** Posição de p dentro da janela [a, b], em 0→1. */
const span = (p: number, [a, b]: readonly [number, number]) => clamp01((p - a) / (b - a))
/** Sobe e desce dentro da janela — para brilhos de passagem. */
const pulse = (t: number) => (t > 0 && t < 1 ? Math.sin(Math.PI * t) : 0)

/** Região "já preenchida": abaixo da linha de nível y + 0,65·x = c. */
const below = (c: number) => `M-400 ${c + 400 * SLOPE}L900 ${c - 900 * SLOPE}L900 1600L-400 1600Z`
const levelLine = (c: number) => `M-400 ${c + 400 * SLOPE}L900 ${c - 900 * SLOPE}`

/** Linhas de construção: prolongamentos das arestas do símbolo. */
const GUIDES = [
  ...[0, 214, 245, 296, 508].map((x) => `M${x} -240V1240`),
  `M-260 ${192.4 + 260 * SLOPE}L760 ${192.4 - 760 * SLOPE}`,
  `M-60 ${383 + 305 * SLOPE}L760 ${383 - 515 * SLOPE}`,
  `M-60 ${1000 + 305 * SLOPE}L760 ${1000 - 515 * SLOPE}`,
  `M-260 ${810 - 260 * SLOPE}L560 ${810 + 560 * SLOPE}`,
]

const CENTER = { x: (MARK_W * MARK_SCALE) / 2, y: LOCKUP_H / 2 }
const TONE = LOGO_TONES.light
const DRAW = { pathLength: 1, strokeDasharray: '1 1' } as const

/** Largura do palco: a mesma regra do CSS (`w-[min(86vw,940px)]`). */
function stageView() {
  const width = Math.min(window.innerWidth * 0.86, 940)
  const ppu = width / LOCKUP_W
  const symbolPx = LOCKUP_H * ppu
  const target = Math.min(window.innerHeight * 0.46, 400)
  /** Escala inicial: o símbolo nasce grande e recua até o lockup. */
  const zoom = Math.min(2.8, Math.max(1, target / symbolPx))
  return { ppu, zoom }
}

export function Preloader({ onDone }: { onDone: () => void }) {
  const [p, setP] = useState(0)
  const [open, setOpen] = useState(true)
  const [view] = useState(stageView)
  const closing = useRef(false)

  const finish = useCallback(() => {
    if (closing.current) return
    closing.current = true
    setP(1)
    setTimeout(() => setOpen(false), HOLD)
  }, [])

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      setP(1)
      const t = setTimeout(() => setOpen(false), 320)
      return () => clearTimeout(t)
    }

    const start = performance.now()
    let raf = 0
    const tick = (now: number) => {
      if (closing.current) return
      const t = Math.min(1, (now - start) / DURATION)
      setP(t)
      if (t < 1) raf = requestAnimationFrame(tick)
      else finish()
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [finish])

  // --- etapas ---
  const site = outCubic(span(p, T.site))
  const guides = span(p, T.guides)
  const traceBack = inOutCubic(span(p, T.traceBack))
  const traceFront = inOutCubic(span(p, T.traceFront))
  const fillBack = inOutCubic(span(p, T.fillBack))
  const fillFront = inOutCubic(span(p, T.fillFront))
  const cut = inOutCubic(span(p, T.cut))
  const finishT = span(p, T.finish)
  const camera = inOutCubic(span(p, T.camera))
  const rules = outCubic(span(p, T.rules))
  const tagline = inOutCubic(span(p, T.tagline))

  // o traçado some enquanto o material ocupa a placa
  const outlineBack = 1 - span(p, [0.38, 0.52])
  const outlineFront = 1 - span(p, [0.43, 0.56])
  const scaffold = site * (1 - span(p, [0.6, 0.7])) // cotas
  const guideAlpha = Math.min(guides * 3, 1) * (1 - span(p, [0.4, 0.56]))

  // nível de preenchimento de cada placa (de baixo para cima, paralelo às arestas)
  const lvlBack = PLATE_LEVELS.back.bottom + 30 - (PLATE_LEVELS.back.bottom - PLATE_LEVELS.back.top + 60) * fillBack
  const lvlFront =
    PLATE_LEVELS.front.bottom + 30 - (PLATE_LEVELS.front.bottom - PLATE_LEVELS.front.top + 60) * fillFront

  // ponta do corte
  const cutX = SLOT.x0 + (SLOT.x1 - SLOT.x0) * cut
  const spark = pulse(cut) * 1.4

  // brilho que corre pelas placas no acabamento
  const sheen = pulse(span(p, [0.6, 0.76]))
  const sheenAt = -620 + 1120 * span(p, [0.6, 0.76])
  const ux = 1 / Math.hypot(1, SLOPE)
  const uy = -SLOPE * ux

  // câmera: símbolo grande no centro → posição exata no lockup
  const zoom = view.zoom + (1 - view.zoom) * camera
  const shift = (LOCKUP_W / 2 - CENTER.x) * (1 - camera)
  /** px de tela → unidades do símbolo, na escala atual */
  const px = (v: number) => v / (view.ppu * MARK_SCALE * zoom)

  const pct = Math.round(p * 100)
  const stage = [...STAGES].reverse().find((s) => p >= s.at)?.label ?? STAGES[0].label

  return (
    <AnimatePresence onExitComplete={onDone}>
      {open && (
        <div key="preloader" className="fixed inset-0 z-[100]">
          {/* lâmina de acento — aparece por um instante atrás da cortina */}
          <motion.div
            className="absolute inset-0 bg-accent"
            exit={{ y: '-100%' }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.1 }}
          />

          <motion.div
            className="absolute inset-0 flex flex-col bg-ink"
            exit={{ y: '-100%' }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            onClick={finish}
            role="status"
            aria-live="polite"
            aria-label={`Carregando ${pct}%`}
          >
            {/* canteiro: grade técnica */}
            <div
              aria-hidden
              className="grid-field absolute inset-0"
              style={{ opacity: site * 0.6 }}
            />
            <div
              aria-hidden
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(115% 75% at 50% 46%, transparent 18%, rgba(5,8,12,0.94) 76%)',
              }}
            />

            {/* cabeçalho técnico */}
            <div
              className="relative z-10 flex items-center justify-between px-[var(--shell)] pt-7"
              style={{ opacity: site }}
            >
              <span className="label-tech text-silver-400/55">Field Industrial</span>
              <span className="label-tech text-silver-400/55">Rev. 2027.01</span>
            </div>

            {/* --- prancha --- */}
            <div className="relative z-10 flex flex-1 items-center justify-center px-6">
              <motion.div
                className="relative w-[min(86vw,940px)]"
                style={{ aspectRatio: `${LOCKUP_W} / ${LOCKUP_H}` }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.35, ease: 'easeIn' }}
              >
                <svg
                  viewBox={LOCKUP_VIEWBOX}
                  className="absolute inset-0 h-full w-full overflow-visible"
                  role="img"
                  aria-label="Field Industrial"
                >
                  <defs>
                    <PlateGradient id="pl-gb" plate="back" />
                    <PlateGradient id="pl-gf" plate="front" />
                    <clipPath id="pl-cb">
                      <path d={PLATE_BACK} />
                    </clipPath>
                    <clipPath id="pl-cf">
                      <path d={PLATE_FRONT_SOLID} />
                    </clipPath>
                    <clipPath id="pl-cf-slot">
                      <path d={PLATE_FRONT} />
                    </clipPath>
                    <clipPath id="pl-rise-b">
                      <path d={below(lvlBack)} />
                    </clipPath>
                    <clipPath id="pl-rise-f">
                      <path d={below(lvlFront)} />
                    </clipPath>
                    <mask id="pl-cut" maskUnits="userSpaceOnUse" x="-100" y="-100" width="800" height="1300">
                      <rect x="-100" y="-100" width="800" height="1300" fill="#fff" />
                      <path d={slotCut(cut)} fill="#000" />
                    </mask>
                    <linearGradient
                      id="pl-sheen"
                      gradientUnits="userSpaceOnUse"
                      x1={(sheenAt - 150) * ux}
                      y1={(sheenAt - 150) * uy}
                      x2={(sheenAt + 150) * ux}
                      y2={(sheenAt + 150) * uy}
                    >
                      <stop offset="0" stopColor="#fff" stopOpacity="0" />
                      <stop offset="0.5" stopColor="#fff" stopOpacity="0.32" />
                      <stop offset="1" stopColor="#fff" stopOpacity="0" />
                    </linearGradient>
                    <radialGradient id="pl-spark">
                      <stop offset="0" stopColor="#ffd2b8" stopOpacity="1" />
                      <stop offset="0.35" stopColor="#ef5a18" stopOpacity="0.55" />
                      <stop offset="1" stopColor="#ef5a18" stopOpacity="0" />
                    </radialGradient>
                    <clipPath id="pl-tag">
                      <rect
                        x={TAGLINE_BOX.x - 2}
                        y={TAGLINE_BOX.y}
                        width={(TAGLINE_BOX.w + 4) * tagline}
                        height={TAGLINE_BOX.h}
                      />
                    </clipPath>
                  </defs>

                  {/* ============ símbolo ============ */}
                  <g
                    transform={`translate(${shift} 0) translate(${CENTER.x} ${CENTER.y}) scale(${zoom}) translate(${-CENTER.x} ${-CENTER.y}) scale(${MARK_SCALE})`}
                  >
                    {/* cotas — linguagem de prancha de engenharia */}
                    {scaffold > 0 && (
                      <g stroke="#8b95a1" strokeWidth={px(1)} opacity={scaffold * 0.5} fill="none">
                        <path d={`M-90 0V${MARK_H * site}`} />
                        <path d={`M${-90 - px(4)} 0H${-90 + px(4)}M${-90 - px(4)} ${MARK_H}H${-90 + px(4)}`} opacity={site} />
                        <path d={`M0 ${MARK_H + 110}H${MARK_W * site}`} />
                        <path
                          d={`M0 ${MARK_H + 110 - px(4)}V${MARK_H + 110 + px(4)}M${MARK_W} ${MARK_H + 110 - px(4)}V${MARK_H + 110 + px(4)}`}
                          opacity={site}
                        />
                      </g>
                    )}

                    {/* linhas de construção */}
                    {guideAlpha > 0 && (
                      <g stroke="#8b95a1" strokeWidth={px(1)} fill="none" opacity={guideAlpha * 0.28}>
                        {GUIDES.map((d) => (
                          <path key={d} d={d} {...DRAW} strokeDashoffset={1 - guides} />
                        ))}
                      </g>
                    )}

                    {/* placa naval: material sobe em nível, paralelo às arestas */}
                    <g clipPath="url(#pl-rise-b)">
                      <path d={PLATE_BACK} fill="url(#pl-gb)" />
                    </g>
                    <g clipPath="url(#pl-cb)" opacity={pulse(fillBack)}>
                      <path d={levelLine(lvlBack)} stroke="#dfe8ef" strokeWidth={px(1.6)} />
                    </g>
                    {outlineBack > 0 && (
                      <path
                        d={PLATE_BACK}
                        fill="none"
                        stroke="#93a2b2"
                        strokeWidth={px(1.4)}
                        strokeLinejoin="round"
                        opacity={outlineBack}
                        {...DRAW}
                        strokeDashoffset={1 - traceBack}
                      />
                    )}

                    {/* placa de aço */}
                    <g clipPath="url(#pl-rise-f)">
                      {cut < 1 ? (
                        <path d={PLATE_FRONT_SOLID} fill="url(#pl-gf)" mask="url(#pl-cut)" />
                      ) : (
                        <path d={PLATE_FRONT} fill="url(#pl-gf)" />
                      )}
                    </g>
                    <g clipPath="url(#pl-cf)" opacity={pulse(fillFront)}>
                      <path d={levelLine(lvlFront)} stroke="#f1f3f5" strokeWidth={px(1.6)} />
                    </g>
                    {outlineFront > 0 && (
                      <path
                        d={PLATE_FRONT_SOLID}
                        fill="none"
                        stroke="#c6ced7"
                        strokeWidth={px(1.4)}
                        strokeLinejoin="round"
                        opacity={outlineFront}
                        {...DRAW}
                        strokeDashoffset={1 - traceFront}
                      />
                    )}

                    {/* corte do "F": a ferramenta entra pela aresta esquerda */}
                    {spark > 0 && (
                      <g opacity={Math.min(1, spark)}>
                        <circle cx={cutX} cy={(slotTop(cutX) + slotBottom(cutX)) / 2} r={70} fill="url(#pl-spark)" />
                        <path
                          d={`M${cutX} ${slotTop(cutX)}V${slotBottom(cutX)}`}
                          stroke="#ffb88f"
                          strokeWidth={px(2)}
                        />
                      </g>
                    )}

                    {/* acabamento: chanfro de luz nas arestas + brilho que corre */}
                    {finishT > 0 && (
                      <g opacity={finishT}>
                        <PlateBevel clip="pl-cb" lit={BEVEL.backLit} shade={BEVEL.backShade} />
                        <PlateBevel clip="pl-cf-slot" lit={BEVEL.frontLit} shade={BEVEL.frontShade} />
                      </g>
                    )}
                    {sheen > 0 && (
                      <g opacity={sheen}>
                        <g clipPath="url(#pl-cb)">
                          <rect x="-50" y="-50" width="620" height="1100" fill="url(#pl-sheen)" />
                        </g>
                        <g clipPath="url(#pl-cf-slot)">
                          <rect x="-50" y="-50" width="620" height="1100" fill="url(#pl-sheen)" />
                        </g>
                      </g>
                    )}
                  </g>

                  {/* ============ assinatura ============ */}
                  <g transform={`translate(${FIELD_AT[0]} ${FIELD_AT[1]})`}>
                    {FIELD_GLYPHS.map((g, i) => {
                      const start = T.field[0] + i * 0.03
                      const t = span(p, [start, start + 0.08])
                      if (t <= 0) return null
                      // letras de dois traços: o principal leva 72% do tempo
                      const strokeT = (k: number) =>
                        g.trace.length === 1 ? t : k === 0 ? clamp01(t / 0.72) : clamp01((t - 0.72) / 0.28)
                      return (
                        <g key={g.d}>
                          <mask id={`pl-l${i}`} maskUnits="userSpaceOnUse" x="-20" y="-20" width="930" height="140">
                            {g.trace.map((d, k) => (
                              <path
                                key={d}
                                d={d}
                                fill="none"
                                stroke="#fff"
                                strokeWidth={22}
                                {...DRAW}
                                strokeDashoffset={1 - strokeT(k)}
                              />
                            ))}
                          </mask>
                          <path d={g.d} fill={TONE.field} mask={`url(#pl-l${i})`} />
                        </g>
                      )
                    })}
                  </g>

                  {rules > 0 && (
                    <g fill={TONE.rule}>
                      <rect
                        x={RULES.left[1] - (RULES.left[1] - RULES.left[0]) * rules}
                        y={RULES.y}
                        width={(RULES.left[1] - RULES.left[0]) * rules}
                        height={RULES.h}
                      />
                      <rect
                        x={RULES.right[0]}
                        y={RULES.y}
                        width={(RULES.right[1] - RULES.right[0]) * rules}
                        height={RULES.h}
                      />
                    </g>
                  )}

                  {/* INDUSTRIAL: as letras se aproximam até o espaçamento final */}
                  <g fill={TONE.industrial} stroke={TONE.industrial} strokeWidth={INDUSTRIAL_WEIGHT}>
                    {INDUSTRIAL_GLYPHS.map((d, i) => {
                      const start = T.industrial[0] + i * 0.01
                      const t = outCubic(span(p, [start, start + 0.06]))
                      if (t <= 0) return null
                      return (
                        <path key={d} d={d} opacity={t} transform={`translate(${(i - 4.5) * 8 * (1 - t)} 0)`} />
                      )
                    })}
                  </g>

                  {/* slogan, revelado da esquerda para a direita */}
                  {tagline > 0 && (
                    <>
                      <g clipPath="url(#pl-tag)">
                        <path d={TAGLINE_GLYPHS.before + TAGLINE_GLYPHS.after} fill={TONE.tagline} />
                        <path d={TAGLINE_GLYPHS.into} fill={TONE.into} />
                      </g>
                      {tagline < 1 && (
                        <rect
                          x={TAGLINE_BOX.x + TAGLINE_BOX.w * tagline}
                          y={TAGLINE_BOX.y - 2}
                          width={2}
                          height={TAGLINE_BOX.h + 4}
                          fill={TONE.into}
                        />
                      )}
                    </>
                  )}
                </svg>
              </motion.div>
            </div>

            {/* --- rodapé: etapa e avanço --- */}
            <div className="relative z-10 px-[var(--shell)] pb-9" style={{ opacity: site }}>
              <div className="mb-4 flex items-end justify-between gap-6">
                <span className="flex flex-col gap-2">
                  <span className="label-tech text-silver-400/40">Etapa</span>
                  <motion.span
                    key={stage}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35 }}
                    className="label-tech text-silver-200"
                  >
                    {stage}
                  </motion.span>
                </span>

                <span
                  className="display text-white tabular-nums"
                  style={{
                    fontSize: 'clamp(1.9rem,5.5vw,3.4rem)',
                    fontVariationSettings: "'wdth' 118",
                    lineHeight: 1,
                  }}
                >
                  {String(pct).padStart(3, '0')}
                  <span className="text-accent">%</span>
                </span>
              </div>

              {/* régua com as marcas de cada etapa */}
              <div className="relative h-px w-full bg-white/12">
                <div className="absolute inset-y-0 left-0 bg-accent" style={{ width: `${pct}%` }} />
                <div className="absolute -top-[3px] h-[7px] w-px bg-accent" style={{ left: `${pct}%` }} />
                {STAGES.slice(1).map((s) => (
                  <span
                    key={s.label}
                    aria-hidden
                    className="absolute -top-[2px] h-[5px] w-px transition-colors duration-300"
                    style={{
                      left: `${s.at * 100}%`,
                      background: p >= s.at ? 'rgba(239,90,24,0.9)' : 'rgba(255,255,255,0.22)',
                    }}
                  />
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between gap-4">
                <span className="label-tech text-silver-400/35">{hero.eyebrow}</span>
                <span className="label-tech hidden text-silver-400/35 sm:block">
                  Lençóis Paulista · SP
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
