/**
 * Página /responsavel-tecnico
 * Slide "Quem assina" e slides de trajetória do portfólio.
 * Todo esse conteúdo leva a nota "Experiência do responsável técnico,
 * anterior à Field Industrial".
 */

export const responsavel = {
  name: 'Fernando Lima',
  role: 'Fundador e responsável técnico',
  intro:
    'Fundador e responsável técnico da Field Industrial. Mais de 18 anos de indústria, de caldeireiro a engenheiro.',
  career: {
    kicker: 'Quem assina',
    headline: ['De caldeireiro', 'a *engenheiro*'],
    items: [
      { org: 'Grupo RM', period: '2008–2014' },
      { org: 'Zilor', period: '2014–2020' },
      { org: 'Bracell', period: '2020–2026' },
      { org: 'Field Industrial', period: '2022–hoje' },
    ],
  },
  trajectory: {
    kicker: 'Trajetória',
    items: [
      { title: 'Projeto Star', desc: 'Caldeira de recuperação química, Bracell' },
      { title: 'Projeto Roberts', desc: 'Pré-evaporadores, Zilor' },
      { title: 'Projeto H', desc: 'Tubulações de alta pressão, Lwart Soluções Ambientais' },
      { title: 'Redutor do digestor' },
      { title: 'Overhaul de turbina de condensação' },
      { title: 'Reparo de balão de caldeira com tratamento térmico' },
    ] as { title: string; desc?: string }[],
  },
}
