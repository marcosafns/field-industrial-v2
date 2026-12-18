/**
 * Páginas de serviço — todas no mesmo modelo:
 * H1, abertura, o que o cliente recebe, normas de referência, cases
 * relacionados e o botão "Solicitar orçamento pelo WhatsApp".
 */

import type { Img } from './content'

export type RelatedCase = {
  /** slug da página do case */
  page: string
  /** âncora dentro da página, quando ela reúne mais de um case */
  anchor?: string
  label: string
  detail?: string
}

export type ServiceBlock =
  | { kind: 'groups'; title: string; groups: { title: string; items: string[] }[] }
  | { kind: 'list'; title: string; items: string[] }
  | { kind: 'text'; title: string; text: string }
  | { kind: 'experience'; title: string; items: string[] }

export type Service = {
  slug: string
  path: string
  /** Nome curto — cards da home e links entre serviços */
  name: string
  /** Texto do card na home */
  summary: string
  h1: string
  intro: string
  /** Chamada de destaque da página */
  pitch?: string
  blocks: ServiceBlock[]
  receives?: string
  norms?: string[]
  related: RelatedCase[]
  footnote?: string
  /** Imagens reais do portfólio (pendentes enquanto vazias) */
  images: Img[]
  /** Nota exibida junto às imagens */
  imagesNote?: string
}

export const services: Service[] = [
  {
    slug: 'projeto-de-equipamentos',
    path: '/servicos/projeto-de-equipamentos',
    name: 'Projeto de equipamentos e dispositivos',
    summary:
      'Dimensionamento estrutural de dispositivos e equipamentos sob medida, com capacidade nominal definida, desenho de conjunto, detalhamento de fabricação e lista de materiais.',
    h1: 'Projeto de equipamentos e dispositivos industriais',
    intro:
      'Dimensionamento estrutural de dispositivos e equipamentos sob medida, com capacidade nominal definida, desenho de conjunto, detalhamento de fabricação e lista de materiais. Quem já montou e manteve equipamento em campo projeta pensando em fabricação, montagem, acesso e manutenção.',
    blocks: [
      {
        kind: 'groups',
        title: 'O que projetamos',
        groups: [
          {
            title: 'Equipamentos de processo',
            items: [
              'Tanque de armazenamento (API 650, NBR 7821)',
              'Vaso de pressão horizontal (ASME VIII Div. 1, NR-13)',
              'Trocador casco-tubo (TEMA, ASME VIII Div. 1)',
              'Calandra de pré-evaporador',
              'Ciclone',
              'Silo e tremonha (EN 1991-4, NBR 8800)',
            ],
          },
          {
            title: 'Movimentação, dutos e dispositivos',
            items: [
              'Chaminé e dutos (ASME STS-1)',
              'Elevador de canecas e transportador helicoidal (CEMA 350, NR-12)',
              'Balancim de içamento (ASME BTH-1, NR-11)',
              'Dispositivo de elevação (NBR 8400-1, NR-12)',
              'Dispositivo de desobstrução',
            ],
          },
          {
            title: 'Acessos, adequações e estruturas',
            items: [
              'Escada marinheiro com gaiola',
              'Plataforma e passarela',
              'Escada com patamares (NR-12, NBR ISO 14122)',
              'Proteções e barreiras',
              'Pipe rack e suportes (NBR 8800)',
              'Pórtico de içamento (NBR 8400-1)',
            ],
          },
        ],
      },
    ],
    receives:
      'Desenho FI.DT com desenho de conjunto, detalhamento de fabricação, cotas, tolerâncias, especificação e lista de materiais.',
    norms: [
      'API 650',
      'NBR 7821',
      'ASME VIII Div. 1',
      'NR-13',
      'TEMA',
      'EN 1991-4',
      'NBR 8800',
      'ASME STS-1',
      'CEMA 350',
      'NR-12',
      'ASME BTH-1',
      'NR-11',
      'NBR 8400-1',
      'NBR ISO 14122',
    ],
    related: [
      { page: 'monovia-trole', label: 'Monovia para trole de elevação' },
      { page: 'cesto-suspenso-fea', label: 'Cesto suspenso de elevação' },
    ],
    images: [],
    imagesNote: 'Ilustrações de escopo. Os desenhos de clientes são confidenciais.',
  },
  {
    slug: 'memorial-de-calculo-fea',
    path: '/servicos/memorial-de-calculo-fea',
    name: 'Memoriais de cálculo e elementos finitos',
    summary:
      'Verificação de tensões, deformações, flambagem e capacidade de carga conforme normas aplicáveis. Análise por elementos finitos estática, modal ou dinâmica.',
    h1: 'Memorial de cálculo e análise por elementos finitos (FEA)',
    intro:
      'Verificação de tensões, deformações, flambagem e capacidade de carga conforme normas aplicáveis. Análise por elementos finitos estática, modal ou dinâmica.',
    blocks: [],
    receives:
      'Memorial FI.MC com premissas, normas, carregamentos, verificações analíticas ou por elementos finitos, critérios de aceitação e conclusão técnica.',
    related: [
      { page: 'cesto-suspenso-fea', label: 'Cesto suspenso de elevação', detail: 'FEA' },
      {
        page: 'fechamento-inox',
        label: 'Fechamento lateral em aço inox',
        detail: 'carga de vento NBR 6123',
      },
    ],
    images: [],
  },
  {
    slug: 'engenharia-reversa',
    path: '/servicos/engenharia-reversa',
    name: 'Engenharia reversa e as built',
    summary:
      'Levantamento dimensional de campo, medição de espessuras, identificação de materiais e modelagem 3D, com recondicionamento ao projeto de base. As built de instalações novas conforme montado.',
    h1: 'Engenharia reversa de equipamentos e as built',
    intro:
      'Equipamentos estáticos e tubulações. Levantamento dimensional de campo, medição de espessuras, identificação de materiais e modelagem 3D, com recondicionamento ao projeto de base. As built de instalações novas, conforme montado.',
    pitch:
      'Tem uma peça ou um equipamento sem desenho? Um croqui, uma foto ou a própria peça já bastam para começar.',
    blocks: [],
    related: [
      {
        page: 'cesto-suspenso-fea',
        label: 'Cesto suspenso de elevação',
        detail: 'engenharia reversa + FEA',
      },
    ],
    images: [],
  },
  {
    slug: 'linha-de-vida',
    path: '/servicos/linha-de-vida',
    name: 'Linhas de vida e ancoragens',
    summary:
      'Linhas de vida horizontais, verticais e móveis, pontos de ancoragem conforme NBR 16325, ensaio de arrancamento e inspeção periódica.',
    h1: 'Projeto de linha de vida e pontos de ancoragem',
    intro:
      'Linhas de vida horizontais, verticais e móveis, dimensionadas para a carga de queda, com memorial de cálculo e desenhos de fabricação e montagem.',
    blocks: [
      {
        kind: 'list',
        title: 'Serviços',
        items: [
          'Linhas de vida horizontais, verticais e móveis',
          'Pontos de ancoragem conforme NBR 16325',
          'Ensaio de arrancamento (pull-out) com dinamômetro e relatório por ponto',
          'Inspeção periódica e placas de identificação',
          'Memorial de cálculo e desenhos de fabricação e montagem',
        ],
      },
    ],
    norms: ['NBR 16325'],
    related: [
      {
        page: 'linhas-de-vida',
        anchor: 'armazem',
        label: 'Linhas de vida em armazém automatizado',
        detail: 'vão de 20 m, 2 pessoas por linha, 600 kgf de força de impacto',
      },
      {
        page: 'linhas-de-vida',
        anchor: 'caminhao-munck',
        label: 'Linha de vida em caminhão munck',
        detail: 'vão de 6.800 mm, cabo Ø 9,5 mm 6x19 AF, flecha dinâmica de 350 mm',
      },
    ],
    images: [],
  },
  {
    slug: 'supervisao-tecnica',
    path: '/servicos/supervisao-tecnica',
    name: 'Supervisão técnica',
    summary:
      'Acompanhamento de todas as etapas, do recebimento de materiais à fabricação, soldagem, montagem, entrega final, partida e curva de aprendizado da operação. Garantia técnica da execução supervisionada.',
    h1: 'Supervisão técnica de fabricação, montagem e partida',
    intro:
      'Acompanhamento de todas as etapas, do recebimento de materiais à fabricação, soldagem, montagem, entrega final, partida (startup) e curva de aprendizado da operação, em conformidade com projeto e normas.',
    blocks: [
      { kind: 'text', title: 'Diferencial', text: 'Garantia técnica da execução supervisionada.' },
      {
        kind: 'experience',
        title: 'Experiência do responsável técnico',
        items: [
          'Projeto Star (caldeira de recuperação química, Bracell)',
          'Projeto Roberts (pré-evaporadores, Zilor)',
          'Projeto H (tubulações de alta pressão, Lwart Soluções Ambientais)',
          'Overhaul de turbina de condensação',
          'Reparo de balão de caldeira com tratamento térmico',
        ],
      },
    ],
    related: [],
    footnote: 'Também apoiamos o planejamento de obras e paradas de manutenção.',
    images: [],
  },
]

export const serviceBySlug = Object.fromEntries(services.map((s) => [s.slug, s]))
