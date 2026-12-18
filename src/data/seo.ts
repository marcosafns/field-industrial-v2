/**
 * SEO técnico — título e descrição de cada página, compartilhamento e
 * dados estruturados. Usado pela pré-renderização (scripts/prerender.mjs),
 * que grava um HTML próprio para cada endereço.
 */

import { casePages } from './cases'
import { company } from './content'
import { services } from './servicos'

export type Route = {
  path: string
  title: string
  description: string
}

/** og:image — trocar por foto real da Field com o logo (1200 × 630 px) quando chegar. */
export const OG_IMAGE = {
  src: '/media/og-field-industrial.jpg',
  width: 1200,
  height: 630,
  alt: 'Field Industrial – Engenharia Mecânica e Soluções Industriais',
}

const SERVICE_SEO: Record<string, { title: string; description: string }> = {
  'projeto-de-equipamentos': {
    title: 'Projeto de Equipamentos e Dispositivos Industriais – Field',
    description:
      'Projeto mecânico de equipamentos e dispositivos sob medida, com desenho de conjunto, detalhamento de fabricação e lista de materiais.',
  },
  'memorial-de-calculo-fea': {
    title: 'Memorial de Cálculo e Análise FEA – Field Industrial',
    description:
      'Verificação de tensões, deformações e capacidade de carga por cálculo analítico ou elementos finitos, conforme normas aplicáveis.',
  },
  'engenharia-reversa': {
    title: 'Engenharia Reversa de Equipamentos e As Built – Field',
    description:
      'Levantamento dimensional em campo, modelagem 3D e desenho de peças e equipamentos sem projeto original. As built de instalações novas.',
  },
  'linha-de-vida': {
    title: 'Projeto de Linha de Vida e Ancoragem NBR 16325 – Field',
    description:
      'Linhas de vida horizontais, verticais e móveis com memorial de cálculo, ensaio de arrancamento e inspeção periódica.',
  },
  'supervisao-tecnica': {
    title: 'Supervisão Técnica de Fabricação e Montagem – Field',
    description:
      'Acompanhamento do recebimento de materiais à partida, com garantia técnica da execução supervisionada.',
  },
}

/**
 * O documento não traz título e descrição próprios para cada case:
 * montados com o nome do case e frases do próprio case.
 */
const CASE_SEO: Record<string, { title: string; description: string }> = {
  'cesto-suspenso-fea': {
    title: 'Cesto Suspenso de Elevação – Field Industrial',
    description:
      'Engenharia reversa com levantamento dimensional, modelagem 3D e análise por elementos finitos. 250 kg de carga nominal (2 pessoas).',
  },
  'linhas-de-vida': {
    title: 'Linhas de Vida: Armazém e Caminhão Munck – Field',
    description:
      'Linhas de vida em armazém automatizado e em caminhão munck: memorial de cálculo e desenhos de fabricação e montagem.',
  },
  'monovia-trole': {
    title: 'Monovia para Trole de Elevação – Field Industrial',
    description:
      'Monovia em perfil I com trole de elevação ao longo do almoxarifado. Projeto e memorial de cálculo pela Field. Cargas de até 150 kg.',
  },
  'fechamento-inox': {
    title: 'Fechamento Lateral em Aço Inox – Field Industrial',
    description:
      'Fechamento lateral de máquina de papel entre colunas de concreto, com carga de vento pela NBR 6123. Aproveitamento integral do inox.',
  },
}

export const routes: Route[] = [
  {
    path: '/',
    title: 'Field Industrial – Engenharia Mecânica em Lençóis Paulista/SP',
    description:
      'Projeto de equipamentos, memorial de cálculo e FEA, engenharia reversa, linha de vida e supervisão técnica. Atendemos Bauru, Jaú, Botucatu e região.',
  },
  ...services.map((s) => ({ path: s.path, ...SERVICE_SEO[s.slug] })),
  {
    path: '/cases',
    title: 'Projetos Entregues – Field Industrial',
    description:
      'Cesto suspenso com FEA, linhas de vida, monovia para trole e fechamento em inox: desafio, solução e entregas de cada projeto.',
  },
  ...casePages.map((c) => ({ path: c.path, ...CASE_SEO[c.slug] })),
  {
    path: '/responsavel-tecnico',
    title: 'Fernando Lima, Engenheiro Mecânico – Field Industrial',
    description:
      'Fundador e responsável técnico da Field Industrial. Mais de 18 anos de indústria, de caldeireiro a engenheiro.',
  },
]

export const routeByPath = Object.fromEntries(routes.map((r) => [r.path, r]))

/** Dados estruturados da home — exatamente como no documento. */
export const HOME_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Field Industrial',
  legalName: 'Fernando H de Lima Engenharia',
  description:
    'Empresa de engenharia mecânica de Lençóis Paulista/SP: projeto de equipamentos, memorial de cálculo e FEA, engenharia reversa, linha de vida e supervisão técnica.',
  url: 'https://fieldindustrial.com.br',
  telephone: '+55-14-99757-5433',
  email: 'contato@fieldindustrial.com.br',
  foundingDate: '2022',
  taxID: '48.922.137/0001-20',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'R. Armando Paccola, 645',
    addressLocality: 'Lençóis Paulista',
    addressRegion: 'SP',
    postalCode: '18683-804',
    addressCountry: 'BR',
  },
  areaServed: [
    'Lençóis Paulista',
    'Bauru',
    'Agudos',
    'Pederneiras',
    'Macatuba',
    'Botucatu',
    'Jaú',
    'Barra Bonita',
    'Marília',
    'Avaré',
    'Ourinhos',
  ],
  openingHours: 'Mo-Fr 07:00-17:00',
  sameAs: [
    'https://www.instagram.com/fieldindustrial/',
    'https://www.linkedin.com/company/fieldindustrial/',
    'https://www.facebook.com/profile.php?id=100090741187124',
  ],
}

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** Tags do <head> de uma página. */
export function headFor(path: string): string {
  const r = routeByPath[path] ?? routeByPath['/']
  const url = `${company.url}${r.path === '/' ? '/' : r.path}`
  const og = `${company.url}${OG_IMAGE.src}`

  const tags = [
    `<title>${esc(r.title)}</title>`,
    `<meta name="description" content="${esc(r.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="pt_BR" />`,
    `<meta property="og:site_name" content="Field Industrial" />`,
    `<meta property="og:title" content="${esc(r.title)}" />`,
    `<meta property="og:description" content="${esc(r.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${og}" />`,
    `<meta property="og:image:width" content="${OG_IMAGE.width}" />`,
    `<meta property="og:image:height" content="${OG_IMAGE.height}" />`,
    `<meta property="og:image:alt" content="${esc(OG_IMAGE.alt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ]

  if (r.path === '/') {
    tags.push(
      `<script type="application/ld+json">${JSON.stringify(HOME_JSON_LD, null, 2).replace(/</g, '\\u003c')}</script>`,
    )
  }

  return tags.join('\n    ')
}
