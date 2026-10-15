/**
 * Geometria da marca Field Industrial — vetorização medida sobre a arte original.
 *
 * Símbolo: duas placas metálicas em vista axonométrica. Toda aresta vertical
 * é vertical; todas as outras seguem a mesma inclinação (tg = 0,65, ≈ 33°).
 * A placa naval (traseira) tem a aba superior que avança sobre a placa de
 * aço; a placa de aço (frontal) tem o rasgo que entra pela aresta esquerda e
 * desenha o "F".
 *
 * Coordenadas do símbolo: 508 × 1000.
 */

export const SLOPE = 0.65
export const MARK_W = 508
export const MARK_H = 1000
export const MARK_VIEWBOX = `0 0 ${MARK_W} ${MARK_H}`

type Pt = readonly [x: number, y: number, r?: number]

const n1 = (v: number) => +v.toFixed(1)

/** Polígono com cantos arredondados (quadrática com controle no vértice). */
function roundedPath(pts: readonly Pt[]) {
  let d = ''
  pts.forEach(([x, y, r = 0], i) => {
    const [px, py] = pts[(i + pts.length - 1) % pts.length]
    const [nx, ny] = pts[(i + 1) % pts.length]
    const lp = Math.hypot(px - x, py - y)
    const ln = Math.hypot(nx - x, ny - y)
    const k = Math.min(r, lp / 2, ln / 2)
    const ax = x + ((px - x) / lp) * k
    const ay = y + ((py - y) / lp) * k
    const bx = x + ((nx - x) / ln) * k
    const by = y + ((ny - y) / ln) * k
    d += `${i ? 'L' : 'M'}${n1(ax)} ${n1(ay)}Q${n1(x)} ${n1(y)} ${n1(bx)} ${n1(by)}`
  })
  return `${d}Z`
}

const line = (...pts: Pt[]) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${n1(x)} ${n1(y)}`).join('')

/* --- placa naval: haste + aba superior --------------------------------- */

const B_TOP_L: Pt = [0, 192.4, 22]
const B_TOP_R: Pt = [296, 0, 10]
const B_FLAG: Pt = [296, 296, 6]
const B_STEP: Pt = [214, 296 + 82 * SLOPE, 5]
const B_BOT_R: Pt = [214, 810 + 214 * SLOPE, 14]
const B_BOT_L: Pt = [0, 810, 16]

/* --- placa de aço: paralelogramo com o rasgo do "F" -------------------- */

/** Rasgo do "F": entra pela aresta esquerda (x0) e termina em x1. */
export const SLOT = { x0: 245, x1: 354, top: 509, bottom: 556 } as const
const FX1 = 508
const fTop = (x: number) => 383 - (x - SLOT.x0) * SLOPE
const fBot = (x: number) => 1000 - (x - SLOT.x0) * SLOPE
export const slotTop = (x: number) => SLOT.top - (x - SLOT.x0) * SLOPE
export const slotBottom = (x: number) => SLOT.bottom - (x - SLOT.x0) * SLOPE

const F_TOP_L: Pt = [SLOT.x0, fTop(SLOT.x0), 14]
const F_TOP_R: Pt = [FX1, fTop(FX1), 14]
const F_BOT_R: Pt = [FX1, fBot(FX1), 14]
const F_BOT_L: Pt = [SLOT.x0, fBot(SLOT.x0), 16]
const S_IN_BOT: Pt = [SLOT.x0, slotBottom(SLOT.x0), 3]
const S_END_BOT: Pt = [SLOT.x1, slotBottom(SLOT.x1), 4]
const S_END_TOP: Pt = [SLOT.x1, slotTop(SLOT.x1), 4]
const S_IN_TOP: Pt = [SLOT.x0, slotTop(SLOT.x0), 3]

export const PLATE_BACK = roundedPath([B_TOP_L, B_TOP_R, B_FLAG, B_STEP, B_BOT_R, B_BOT_L])

export const PLATE_FRONT = roundedPath([
  F_TOP_L, F_TOP_R, F_BOT_R, F_BOT_L, S_IN_BOT, S_END_BOT, S_END_TOP, S_IN_TOP,
])

/** Placa de aço ainda sem o rasgo — usada na abertura, antes do corte. */
export const PLATE_FRONT_SOLID = roundedPath([F_TOP_L, F_TOP_R, F_BOT_R, F_BOT_L])

/** Rasgo aberto até a profundidade `t` (0 → 1), a partir da aresta esquerda. */
export function slotCut(t: number) {
  const x = SLOT.x0 + (SLOT.x1 - SLOT.x0) * t
  const out = SLOT.x0 - 40
  return roundedPath([
    [out, slotTop(out)],
    [x, slotTop(x), 4],
    [x, slotBottom(x), 4],
    [out, slotBottom(out)],
  ])
}

/**
 * Faixas de "nível" paralelas às arestas inclinadas (y + 0,65·x constante).
 * Cada placa vai de `top` (aresta superior) a `bottom` (ponto mais baixo).
 */
export const PLATE_LEVELS = {
  back: { top: 192.4, bottom: B_BOT_R[1] + B_BOT_R[0] * SLOPE },
  front: { top: fTop(SLOT.x0) + SLOT.x0 * SLOPE, bottom: fBot(SLOT.x0) + SLOT.x0 * SLOPE },
} as const

/**
 * Chanfro de luz: arestas voltadas para cima e para a direita recebem
 * brilho; as voltadas para a esquerda e para baixo, sombra — como na arte.
 */
export const BEVEL = {
  backLit: line(B_TOP_L, B_TOP_R, B_FLAG) + line(B_STEP, B_BOT_R),
  backShade: line(B_FLAG, B_STEP) + line(B_BOT_R, B_BOT_L, B_TOP_L),
  frontLit: line(F_TOP_L, F_TOP_R, F_BOT_R) + line(S_IN_BOT, S_END_BOT),
  frontShade: line(F_BOT_R, F_BOT_L, S_IN_BOT) + line(S_END_BOT, S_END_TOP, S_IN_TOP, F_TOP_L),
}

/** Gradientes medidos na arte: a luz vem do alto, à direita. */
export const PLATE_GRADIENTS = {
  back: {
    from: [-321, 182],
    to: [99, -56],
    stops: ['#041f2d', '#082334', '#143041', '#264253', '#3c586a', '#5b7586'],
  },
  front: {
    from: [-254, 170],
    to: [214, -143],
    stops: ['#414143', '#4a4a4c', '#606062', '#7b7b7d', '#9b9b9c', '#bbbabb'],
  },
} as const

/* ========================================================================
   Lockup horizontal — símbolo + FIELD + — INDUSTRIAL — (+ slogan)

   Coordenadas em px da arte original, origem no canto superior esquerdo
   do símbolo. Tudo se alinha à largura do FIELD: réguas, INDUSTRIAL e
   slogan terminam exatamente onde ele termina.
   ======================================================================== */

export const LOCKUP_W = 1186
export const LOCKUP_H = 346.4
export const LOCKUP_VIEWBOX = `0 0 ${LOCKUP_W} ${LOCKUP_H}`
/** Escala do símbolo (508 × 1000) dentro do lockup. */
export const MARK_SCALE = LOCKUP_H / MARK_H

/** Origem do FIELD no lockup. Altura de caixa 93, haste 16. */
export const FIELD_AT = [297.5, 77.5] as const

/**
 * Letras do FIELD em coordenadas locais. `d` é o contorno; `trace` são os
 * eixos dos traços, na ordem em que a abertura os desenha.
 * Cantos externos com raio 20, internos com raio 4; o "D" tem a haste
 * esquerda chanfrada a 45° e o traço superior solto, como no original.
 */
export const FIELD_GLYPHS = [
  {
    d: 'M0 93V20A20 20 0 0 1 20 0H107V16H20A4 4 0 0 0 16 20V39.5H94V55.5H16V93Z',
    trace: ['M8 95V20A12 12 0 0 1 20 8H108', 'M8 47.5H95'],
  },
  {
    d: 'M205 0H221V93H205Z',
    trace: ['M213 -1V94'],
  },
  {
    d: 'M454 0V16H363A4 4 0 0 0 359 20V39.5H440V55.5H359V73A4 4 0 0 0 363 77H454V93H363A20 20 0 0 1 343 73V20A20 20 0 0 1 363 0Z',
    trace: ['M455 8H363A12 12 0 0 0 351 20V73A12 12 0 0 0 363 85H455', 'M351 47.5H441'],
  },
  {
    d: 'M567 0H583V73A4 4 0 0 0 587 77H671V93H587A20 20 0 0 1 567 73Z',
    trace: ['M575 -1V73A12 12 0 0 0 587 85H672'],
  },
  {
    d: 'M782 0H868A20 20 0 0 1 888 20V73A20 20 0 0 1 868 93H782V39.5L798 55.5V77H868A4 4 0 0 0 872 73V20A4 4 0 0 0 868 16H782Z',
    trace: ['M790 37V85H868A12 12 0 0 0 880 73V20A12 12 0 0 0 868 8H781'],
  },
] as const

/** Contorno extra que leva a Montserrat Medium ao peso do INDUSTRIAL original. */
export const INDUSTRIAL_WEIGHT = 1.2

/** Réguas que ladeiam INDUSTRIAL. */
export const RULES = { y: 240.3, h: 3.2, left: [297.5, 363.5], right: [1118.5, 1185.5] } as const

/** Faixa ocupada pelo slogan (mesma largura do FIELD). */
export const TAGLINE_BOX = { x: 297.5, y: 312, w: 888, h: 30 } as const

export const LOGO_TONES = {
  /** sobre fundo escuro */
  light: { field: '#ffffff', industrial: '#aeb6bf', rule: '#8b95a1', tagline: '#c9ced5', into: '#ef5a18' },
  /** sobre fundo claro — as cores da arte original */
  dark: { field: '#04101f', industrial: '#5b5b5d', rule: '#6f6f71', tagline: '#05080c', into: '#ef5a18' },
} as const
