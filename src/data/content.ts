/**
 * Conteúdo editorial — Field Industrial
 *
 * Fonte: "Site Field Industrial – alterações para o programador" (18/12/2026),
 * baseado na Apresentação Institucional 2027 e no Portfólio 2027.
 * Fabricação e montagem aparecem sempre "com parceiros sob gestão e garantia
 * da Field", nunca como se a Field fabricasse.
 */

export type Img = { src: string; alt: string; width: number; height: number }

const WHATSAPP_MESSAGE = 'Olá, vim pelo site e gostaria de um orçamento com a Field Industrial.'

export const company = {
  name: 'Field Industrial',
  legal: 'Fernando H de Lima Engenharia',
  cnpj: '48.922.137/0001-20',
  crea: 'CREA empresarial 2687892',
  /** Assinatura oficial (substitui o slogan em inglês) */
  signature: 'Engenharia Mecânica e Soluções Industriais',
  street: 'R. Armando Paccola, 645',
  city: 'Lençóis Paulista/SP',
  zip: 'CEP 18683-804',
  address: 'R. Armando Paccola, 645 · Lençóis Paulista/SP · CEP 18683-804',
  phone: '(14) 99757-5433',
  phoneHref: 'tel:+5514997575433',
  whatsappMessage: WHATSAPP_MESSAGE,
  whatsapp: `https://wa.me/5514997575433?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
  email: 'contato@fieldindustrial.com.br',
  handle: '@fieldindustrial',
  url: 'https://fieldindustrial.com.br',
  legalLine:
    'Field Industrial é marca de Fernando H de Lima Engenharia · CNPJ 48.922.137/0001-20 · CREA empresarial 2687892',
}

export const social = [
  { name: 'Instagram', href: 'https://www.instagram.com/fieldindustrial/' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/fieldindustrial/' },
  { name: 'Facebook', href: 'https://www.facebook.com/profile.php?id=100090741187124' },
] as const

export const cta = {
  whatsapp: 'Solicitar orçamento pelo WhatsApp',
  whatsappShort: 'Solicitar orçamento',
  email: 'Enviar e-mail',
  cases: 'Ver projetos entregues',
  allCases: 'Ver todos os cases',
}

/** Menu: Empresa · Serviços · Cases · Responsável técnico · Contato, sem números. */
export const nav = [
  { label: 'Empresa', href: '/#empresa', section: 'empresa', tracks: ['empresa', 'ponta-a-ponta'] },
  { label: 'Serviços', href: '/#servicos', section: 'servicos', tracks: ['servicos'], prefix: '/servicos' },
  { label: 'Cases', href: '/cases', tracks: ['cases'], prefix: '/cases' },
  { label: 'Responsável técnico', href: '/responsavel-tecnico', tracks: [], prefix: '/responsavel-tecnico' },
  { label: 'Contato', href: '/#contato', section: 'contato', tracks: ['contato'] },
] as const

/* ------------------------------------------------------------------
   Imagens reais da Field

   O documento pede só fotos reais (portfólio 2027 e pasta 05 Marketing).
   Enquanto um campo estiver `null`, o site mostra o grafismo da marca no
   lugar (nunca foto de banco ou gerada por IA). Para publicar a foto:
   salve em public/media/ em WebP (máx. 200 KB) e preencha o campo.
   ------------------------------------------------------------------ */

export const media: Record<string, Img | null> = {
  /** Foto real de campo do Fernando, ou o modelo 3D do cesto suspenso sobre fundo escuro */
  hero: null,
  /** Retrato do Fernando com o uniforme da Field (foto do portfólio) */
  about: null,
  /** Análise FEA do cesto suspenso */
  flowProjeto: null,
  /** Foto real de inspeção interna (Fernando no equipamento) */
  flowFabricacao: null,
  /** Foto real de autoclave ou de campo */
  flowPartida: null,
  /** Retrato atual do Fernando (portfólio). Até chegar, usa o retrato que já estava no site. */
  fernando: {
    src: '/media/fernando.webp',
    alt: 'Fernando Lima, fundador e responsável técnico da Field Industrial',
    width: 800,
    height: 800,
  },
}

/* ------------------------------------------------------------------
   Home
   ------------------------------------------------------------------ */

export const hero = {
  eyebrow: 'Engenharia mecânica · Lençóis Paulista/SP',
  headline: ['Engenharia mecânica', 'para a indústria,', 'do projeto à *partida*'],
  body: 'Projetamos e calculamos equipamentos e dispositivos industriais e supervisionamos a fabricação, a montagem e a partida. Engenharia próxima, prática e responsável, feita por quem conhece o campo.',
  facts: ['Fundada em 2022', 'Lençóis Paulista/SP', 'CREA empresarial 2687892'],
}

/** Números do portfólio. O HTML já entrega o número final. */
export const metrics = [
  {
    value: 100,
    prefix: '+',
    suffix: '',
    label: 'ARTs emitidas',
    note: 'Projetos, memoriais de cálculo, laudos e supervisões registrados no CREA.',
  },
  {
    value: 30,
    prefix: '',
    suffix: '+',
    label: 'Clientes atendidos',
    note: 'Indústrias, montadoras e prestadores de serviço industriais.',
  },
  {
    value: 18,
    prefix: '',
    suffix: '+',
    label: 'Anos de campo',
    note: 'Do responsável técnico, de caldeireiro a engenheiro, em montagens, paradas e grandes obras.',
  },
  {
    value: 5,
    prefix: '',
    suffix: '',
    label: 'Segmentos industriais',
    note: 'Celulose e papel, sucroenergético, óleo e gás, alimentos e bebidas e energia.',
  },
]

export const about = {
  kicker: 'Quem somos',
  stamp: 'Field Industrial · desde 2022',
  headline: ['Engenharia mecânica', 'feita para a *indústria*'],
  text: 'Fundada em 2022, em Lençóis Paulista/SP, a Field Industrial é uma empresa de engenharia mecânica criada para levar à indústria uma engenharia próxima, prática e responsável.',
}

/** Nascemos do campo (conceito) */
export const concept = {
  kicker: 'Nascemos do campo',
  items: [
    {
      title: 'Field é campo industrial',
      desc: 'O nome vem do campo da indústria: a fábrica, a obra e o equipamento em operação. É ali que a nossa engenharia acontece.',
    },
    {
      title: 'Engenharia que começa no equipamento',
      desc: 'Cada solução parte do que vemos e medimos no local, e não só do que está no papel.',
    },
    {
      title: 'Perto de quem executa',
      desc: 'Falamos a mesma língua de quem fabrica, monta e mantém, e mantemos a engenharia ao lado da execução.',
    },
    {
      title: 'Soluções viáveis',
      desc: 'Priorizamos o que o cliente consegue executar, com os recursos e o prazo que ele tem.',
    },
  ],
}

export const compliance = [
  { code: 'NR-13', desc: 'Vasos de pressão, caldeiras e tubulações' },
  { code: 'NR-12', desc: 'Segurança em máquinas e equipamentos' },
  { code: 'ASME', desc: 'Projeto e inspeção conforme código' },
  { code: 'AWS', desc: 'Qualificação de procedimentos de soldagem' },
  { code: 'ABNT', desc: 'Normas técnicas brasileiras' },
]

/** De ponta a ponta (substitui "Áreas de atuação") */
export const flow = {
  kicker: 'De ponta a ponta',
  headline: ['Do projeto à partida,', 'de ponta a *ponta*'],
  items: [
    {
      n: '01',
      title: 'Projeto',
      desc: 'Entendemos a necessidade da planta e entregamos a solução projetada, calculada e documentada.',
      image: media.flowProjeto,
    },
    {
      n: '02',
      title: 'Fabricação e montagem',
      desc: 'Levamos o projeto à fabricação e à montagem, com parceiros sob gestão e garantia da Field.',
      image: media.flowFabricacao,
    },
    {
      n: '03',
      title: 'Supervisão e partida',
      desc: 'Acompanhamos a execução até a partida do equipamento e a entrada em operação.',
      image: media.flowPartida,
    },
  ],
}

export const servicesSection = {
  kicker: 'Serviços',
  headline: ['O que', '*entregamos*'],
  footnote: 'Também apoiamos o planejamento de obras e paradas de manutenção.',
}

export const casesSection = {
  kicker: 'Cases',
  headline: ['Projetos', '*entregues*'],
}

/** Como trabalhamos (substitui o "Método" de 6 etapas) */
export const method = {
  kicker: 'Método',
  headline: ['Como', '*trabalhamos*'],
  steps: [
    'Levantamento técnico em campo',
    'Definição de escopo, prazo e entregáveis',
    'Projeto, cálculo ou inspeção',
    'Entrega documentada com ART',
  ],
}

export const philosophy = {
  kicker: 'Nossa filosofia',
  headline: ['Missão, visão', 'e *valores*'],
  cards: [
    {
      label: 'Missão',
      text: 'Resolver com engenharia os desafios mecânicos da indústria, com soluções técnicas confiáveis.',
    },
    {
      label: 'Visão',
      text: 'Ser a primeira escolha da indústria do interior de São Paulo em engenharia mecânica.',
    },
  ],
  values: [
    'Segurança em primeiro lugar',
    'Qualidade da mão de obra',
    'Respeito às normas do cliente',
    'Transparência em escopo e prazo',
    'Relações de longo prazo',
  ],
}

export const segments = [
  'Celulose e papel',
  'Sucroenergético',
  'Óleo e gás',
  'Alimentos e bebidas',
  'Energia',
]

export const clientsSection = { title: 'Clientes que confiam na Field' }

export const clients = [
  { name: 'Bracell', logo: '/media/clients/bracell.webp' },
  { name: 'Bracell Papéis', logo: '/media/clients/bracell-papeis.webp' },
  { name: 'Barbieri', logo: '/media/clients/barbieri.webp' },
  { name: 'Micro Metal', logo: '/media/clients/micrometal.webp' },
  { name: 'Grupo Água Bonita', logo: '/media/clients/aguabonita.webp' },
  { name: 'Mills', logo: '/media/clients/mills.webp' },
  { name: 'Quality Seg', logo: '/media/clients/qualityseg.webp' },
  { name: 'Wolmec', logo: '/media/clients/wolmec.webp' },
]

export const contact = {
  kicker: 'Contato',
  headline: ['Engenharia para a sua', 'próxima *demanda*'],
  text: 'Conte com a Field Industrial para tirar a sua próxima demanda do papel. Fale direto com o engenheiro responsável.',
}

/** Nota obrigatória em todo conteúdo anterior à Field */
export const PRIOR_EXPERIENCE_NOTE = 'Experiência do responsável técnico, anterior à Field Industrial'

/** Nota obrigatória quando aparecem ilustrações de escopo */
export const SCOPE_ILLUSTRATION_NOTE = 'Ilustrações de escopo. Os desenhos de clientes são confidenciais.'
