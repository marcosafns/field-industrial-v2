/**
 * Cases — mesmo bloco do portfólio:
 * segmento, cidade e ano · Desafio · Solução · números em destaque · Entregas · imagem.
 * O nome do cliente não aparece, só o segmento.
 */

import type { Img } from './content'

export type CaseEntry = {
  /** âncora dentro da página */
  id: string
  title: string
  segment: string
  city?: string
  year: string
  challenge: string
  solution: string
  numbers: { pre?: string; value: string; label?: string }[]
  deliverables: string[]
  /** Imagens do portfólio 2027 (pendentes enquanto vazias) */
  images: Img[]
  /** Usa ilustrações de escopo no lugar dos desenhos do cliente */
  scopeIllustrations?: boolean
}

export type CasePage = {
  slug: string
  path: string
  h1: string
  /** Título do card (home e /cases), quando diferente do H1 */
  cardTitle?: string
  /** Destaque curto usado na home */
  highlight?: string
  entries: CaseEntry[]
}

const cesto: CaseEntry = {
  id: 'cesto-suspenso',
  title: 'Cesto suspenso de elevação',
  segment: 'Empresa de montagens industriais',
  year: '2026',
  challenge:
    'Cesto acoplado para içamento de pessoas sem projeto de origem nem comprovação da capacidade de carga.',
  solution:
    'Engenharia reversa com levantamento dimensional, modelagem 3D e análise por elementos finitos. Verificação de tensões de Von Mises, deslocamentos e fator de segurança conforme NBR 8400 e NR-12.',
  numbers: [
    { value: '250 kg', label: 'de carga nominal (2 pessoas)' },
    { value: '1,16 mm', label: 'de deslocamento máximo' },
  ],
  deliverables: [
    'Memorial de cálculo FI.MC com FEA',
    'Prancha de fabricação',
    'ART registrada no CREA',
  ],
  images: [],
}

const armazem: CaseEntry = {
  id: 'armazem',
  title: 'Linhas de vida em armazém automatizado',
  segment: 'Papel e celulose',
  city: 'Lençóis Paulista/SP',
  year: '2026',
  challenge:
    'Trabalho em altura na cobertura e nas escadas de acesso de armazém com transelevador.',
  solution:
    'Linhas horizontais flexíveis na cobertura, com esticadores e apoios intermediários, e linhas verticais nas escadas. Projeto para duas montadoras da obra.',
  numbers: [
    { value: '20 m', label: 'de vão máximo entre ancoragens' },
    { value: '2 pessoas', label: 'por linha, até 120 kg cada' },
    { value: '600 kgf', label: 'de força de impacto de projeto' },
  ],
  deliverables: ['Memorial de cálculo', 'Desenhos de fabricação e montagem'],
  images: [],
}

const munck: CaseEntry = {
  id: 'caminhao-munck',
  title: 'Linha de vida em caminhão munck',
  segment: 'Locadora de equipamentos',
  year: '2026',
  challenge: 'Trabalho em altura sobre a carroceria do caminhão.',
  solution:
    'Linha de vida horizontal flexível móvel, com dimensionamento do cabo de aço, flecha dinâmica, esforços nas ancoragens e verificação dos postes.',
  numbers: [
    { value: '6.800 mm', label: 'de vão entre postes' },
    { pre: 'Cabo', value: 'Ø 9,5 mm', label: '6x19 AF' },
    { value: '350 mm', label: 'de flecha dinâmica máxima' },
  ],
  deliverables: ['Memorial de cálculo', 'Desenhos de fabricação'],
  images: [],
}

const monovia: CaseEntry = {
  id: 'monovia',
  title: 'Monovia para trole de elevação',
  segment: 'Indústria de gases industriais',
  year: '2025',
  challenge:
    'Almoxarifado de peças pesadas em contêiner, com movimentação manual de cargas de até 150 kg.',
  solution:
    'Monovia em perfil I com trole de elevação ao longo do almoxarifado. Projeto e memorial de cálculo pela Field. Fabricação e instalação com parceiros sob gestão e garantia da Field.',
  numbers: [{ pre: 'Cargas de até', value: '150 kg' }],
  deliverables: [
    'Modelo 3D e desenhos de fabricação',
    'Memorial de cálculo da monovia',
    'Supervisão da fabricação e da instalação em campo',
    'ART registrada no CREA',
  ],
  images: [],
  scopeIllustrations: true,
}

const inox: CaseEntry = {
  id: 'fechamento-inox',
  title: 'Fechamento lateral em aço inox',
  segment: 'Papel e celulose',
  city: 'Piracicaba/SP',
  year: '2026',
  challenge:
    'Fechamento lateral de máquina de papel entre colunas de concreto, usando o material disponível do cliente: cantoneiras e chapas em inox AISI 304.',
  solution:
    'Projeto e memorial de cálculo adequados ao material disponível, com carga de vento pela NBR 6123 e verificação de cantoneiras, talas, soldas e ligações parafusadas M12 A2-70. Aproveitamento integral do inox.',
  numbers: [
    { value: '5.690 × 6.100 mm', label: 'de vão livre entre colunas' },
    { value: '1,19 kN/m²', label: 'de pressão de vento de cálculo' },
  ],
  deliverables: [
    'Memorial de cálculo FI.MC',
    'Desenho de conjunto e lista de materiais',
    'ART registrada no CREA',
  ],
  images: [],
}

export const casePages: CasePage[] = [
  {
    slug: 'cesto-suspenso-fea',
    path: '/cases/cesto-suspenso-fea',
    h1: 'Cesto suspenso de elevação',
    highlight: 'Análise por elementos finitos, 250 kg, 2 pessoas',
    entries: [cesto],
  },
  {
    slug: 'linhas-de-vida',
    path: '/cases/linhas-de-vida',
    h1: 'Linhas de vida: armazém automatizado e caminhão munck',
    cardTitle: 'Linhas de vida',
    highlight: 'Armazém automatizado e caminhão munck',
    entries: [armazem, munck],
  },
  {
    slug: 'monovia-trole',
    path: '/cases/monovia-trole',
    h1: 'Monovia para trole de elevação',
    highlight:
      'Projeto, memorial de cálculo e supervisão da fabricação e da instalação',
    entries: [monovia],
  },
  {
    slug: 'fechamento-inox',
    path: '/cases/fechamento-inox',
    h1: 'Fechamento lateral em aço inox',
    entries: [inox],
  },
]

export const casePageBySlug = Object.fromEntries(casePages.map((c) => [c.slug, c]))

/** Os cinco cases, na ordem do portfólio, para a página /cases */
export const allCases = casePages.flatMap((p) =>
  p.entries.map((e) => ({ ...e, href: p.entries.length > 1 ? `${p.path}#${e.id}` : p.path })),
)

/** Os três destaques da home */
export const homeHighlights = ['cesto-suspenso-fea', 'linhas-de-vida', 'monovia-trole'].map(
  (slug) => casePageBySlug[slug],
)

export const casesIndex = {
  h1: 'Projetos entregues',
  intro:
    'Cesto suspenso com FEA, linhas de vida, monovia para trole e fechamento em inox: desafio, solução e entregas de cada projeto.',
}

/** Segmento · cidade · ano */
export function caseMeta(e: CaseEntry) {
  return [e.segment, e.city, e.year].filter(Boolean).join(' · ')
}
