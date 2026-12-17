export interface QuestionItem {
  id: string;
  label: string;
  type: 'hybrid' | 'narrative' | 'multicheck';
  options?: string[];
  defaultChecked?: string[];
  defaultText?: string;
}

export interface InstrumentalBlock {
  id: string;
  shortLabel: string;
  fullTitle: string;
  conditional?: boolean;
  completed?: boolean;
  questions: QuestionItem[];
}

export interface InstrumentalSpec {
  id: string;
  name: string;
  profession: 'servico_social' | 'psicologia';
  badge: string;
  subtitle: string;
  intervieweeProfiles: string[];
  blocks: InstrumentalBlock[];
}

export const PILOT_INSTRUMENTAIS: InstrumentalSpec[] = [
  {
    id: 'guarda-ss',
    name: 'Guarda e Convivência Familiar (SS — 17 Blocos)',
    profession: 'servico_social',
    badge: 'Serviço Social',
    subtitle: 'Instrumental Completo — 17 Blocos (Módulos 12 a 15 Condicionais)',
    intervieweeProfiles: [
      'Requerente / Genitor',
      'Requerido / Outro Genitor',
      'Terceiro (Guarda por Terceiros)',
      'Criança / Adolescente',
      'Primeira Infância',
    ],
    blocks: [
      {
        id: 'g-b1',
        shortLabel: 'Bloco 1 • Identificação e Vínculo',
        fullTitle: 'Bloco 1 e 2 — Identificação e Contexto Atual do Entrevistado',
        completed: true,
        questions: [
          {
            id: 'g-b1-q1',
            label: '1. Situação laboral, renda declarada e organização da jornada de trabalho:',
            type: 'hybrid',
            options: ['Vínculo Formal (CLT)', 'Informal / Autônomo', 'Desempregado(a)', 'Benefício Social'],
            defaultChecked: ['Vínculo Formal (CLT)'],
            defaultText:
              'Auxiliar administrativa em clínica odontológica no Centro, expediente das 08h às 17h30, renda mensal formal de R$ 2.150,00.',
          },
          {
            id: 'g-b1-q2',
            label: '2. Composição atual do núcleo familiar e rede de apoio imediata:',
            type: 'narrative',
            defaultText:
              'Reside com o filho Lucas (8 anos). Avó materna mora a 4 quadras e auxilia na retirada escolar às 11h30 e almoço.',
          },
        ],
      },
      {
        id: 'g-b4',
        shortLabel: 'Bloco 4 • Situação Habitacional',
        fullTitle: 'Bloco 4 — Situação Habitacional e Rotina',
        questions: [
          {
            id: 'g-b4-q1',
            label: '1. O imóvel possui condições adequadas de habitabilidade e espaço para a criança?',
            type: 'hybrid',
            options: ['Sim', 'Não', 'Parcialmente'],
            defaultChecked: ['Sim'],
            defaultText:
              'Residência alugada com 2 quartos no Bairro Santa Fé; criança possui dormitório individual com ventilação adequada e mobiliário escolar.',
          },
          {
            id: 'g-b4-q2',
            label: '2. Família inscrita no CadÚnico / Benefícios Sociais?',
            type: 'hybrid',
            options: ['Sim', 'Não', 'Parcialmente'],
            defaultChecked: ['Não'],
            defaultText:
              'Genitora relata renda formal como auxiliar administrativa (R$ 2.150,00), sem recebimento de benefícios de transferência de renda.',
          },
        ],
      },
      {
        id: 'g-b6',
        shortLabel: 'Bloco 6 • Pós-Separação e Conflitos',
        fullTitle: 'Bloco 6 e 7 — Pós-Separação, Violência e Proteção de Direitos',
        questions: [
          {
            id: 'g-b6-q1',
            label: '1. Existe histórico de violência doméstica ou medida protetiva vigente?',
            type: 'hybrid',
            options: ['Sim', 'Não', 'Parcialmente'],
            defaultChecked: ['Sim'],
            defaultText:
              'Consta Medida Protetiva de Urgência (processo correlato 0803112-44.2025.8.12.0001). Entregas da criança vêm sendo mediadas pela avó materna.',
          },
        ],
      },
      {
        id: 'g-b8',
        shortLabel: 'Bloco 8 • Rotina da Criança',
        fullTitle: 'Bloco 8 — Criança ou Adolescente: Rotina, Desenvolvimento e Necessidades',
        questions: [
          {
            id: 'g-b8-q1',
            label: '1. Acompanhamento escolar, saúde, vacinação e atividades de lazer:',
            type: 'hybrid',
            options: ['Adequado', 'Parcial', 'Necessita encaminhamento'],
            defaultChecked: ['Adequado'],
            defaultText:
              'Matriculado no 3º ano da E.M. Prof. Carlos (período matutino), carteira vacinal atualizada, pratica futsal no contraturno às terças e quintas.',
          },
        ],
      },
      {
        id: 'g-b9',
        shortLabel: 'Bloco 9 • Exercício da Guarda',
        fullTitle: 'Bloco 9 e 10 — Exercício da Guarda, Convivência e Corresponsabilidade',
        questions: [
          {
            id: 'g-b9-q1',
            label: '1. Como se organiza atualmente a convivência com o outro genitor e divisão de despesas?',
            type: 'narrative',
            defaultText:
              'Convivência quinzenal aos fins de semana; pensão alimentícia descontada em folha conforme acordo anterior.',
          },
        ],
      },
      {
        id: 'g-b12',
        shortLabel: 'Bloco 12 • Guarda por Terceiros (Cond.)',
        fullTitle: 'Bloco 12 (Modular) — Guarda Exercida ou Pretendida por Terceiros',
        conditional: true,
        questions: [
          {
            id: 'g-b12-q1',
            label: '1. Motivo do exercício ou pretensão da guarda por terceiro e relação com os genitores:',
            type: 'hybrid',
            options: ['Anuência dos genitores', 'Litigiosa', 'Acolhimento prévio'],
            defaultChecked: [],
            defaultText: '',
          },
        ],
      },
      {
        id: 'g-b14',
        shortLabel: 'Bloco 14 • Escuta de Criança/Adolesc. (Cond.)',
        fullTitle: 'Bloco 14 (Modular) — Escuta Qualificada de Crianças e Adolescentes',
        conditional: true,
        questions: [
          {
            id: 'g-b14-q1',
            label: '1. Manifestação de sentimentos quanto à rotina familiar e desejo de convivência:',
            type: 'hybrid',
            options: ['Deseja convivência', 'Resistência / Medo', 'Indiferente'],
            defaultChecked: ['Deseja convivência'],
            defaultText:
              'Criança relata gostar de brincar com o pai nos fins de semana, mas expressa desconforto quando há discussões entre os adultos na entrega.',
          },
        ],
      },
      {
        id: 'g-b17',
        shortLabel: 'Bloco 17 • Observações Técnicas',
        fullTitle: 'Bloco 17 — Síntese e Observações Técnicas do(a) Assistente Social',
        questions: [
          {
            id: 'g-b17-q1',
            label: '1. Registro complementar e encaminhamentos à rede socioassistencial:',
            type: 'narrative',
            defaultText:
              'Recomenda-se visita domiciliar e contato com a unidade escolar para triangulação de informações.',
          },
        ],
      },
    ],
  },
  {
    id: 'interdicao-ss',
    name: 'Interdição / Curatela e Substituição (SS — Híbrido)',
    profession: 'servico_social',
    badge: 'Serviço Social',
    subtitle: '17 Blocos + Bloco Complementar Condicional (Substituição/Remoção)',
    intervieweeProfiles: [
      'Requerente / Pretendente a Curador',
      'Pessoa Interditanda / Curatelada',
      'Curador Atual',
      'Familiar / Rede de Apoio',
    ],
    blocks: [
      {
        id: 'i-b1',
        shortLabel: 'Bloco 1 • Caracterização da Demanda',
        fullTitle: 'Bloco 1 e 2 — Demanda e Identificação do Pretendente à Curatela',
        completed: true,
        questions: [
          {
            id: 'i-b1-q1',
            label: '1. Natureza do pedido judicial:',
            type: 'hybrid',
            options: ['Interdição / Curatela Inicial', 'Substituição de Curador', 'Remoção de Curador', 'Revisão'],
            defaultChecked: ['Substituição de Curador'],
            defaultText: 'Sobrinho Marcos Souza pleiteia substituição em razão do falecimento da curadora anterior.',
          },
        ],
      },
      {
        id: 'i-b6',
        shortLabel: 'Bloco 6 • Funcionalidade e Autonomia',
        fullTitle: 'Bloco 5 e 6 — Condições de Saúde, Funcionalidade e Necessidades de Apoio',
        questions: [
          {
            id: 'i-b6-q1',
            label: '1. Grau de autonomia para atos da vida civil e cuidados diários:',
            type: 'hybrid',
            options: ['Independente', 'Apoio Parcial', 'Dependência Integral', 'Uso de Medicação Contínua'],
            defaultChecked: ['Dependência Integral', 'Uso de Medicação Contínua'],
            defaultText:
              'Diagnóstico de síndrome demencial avançada; necessita auxílio contínuo para higiene, alimentação e gestão bancária.',
          },
          {
            id: 'i-b6-q2',
            label: '2. Administração financeira, benefícios previdenciários (BPC/INSS) e patrimônio:',
            type: 'hybrid',
            options: ['Aposentadoria INSS', 'BPC/LOAS', 'Imóvel Próprio', 'Prestação de Contas Regular'],
            defaultChecked: ['Aposentadoria INSS', 'Prestação de Contas Regular'],
            defaultText:
              'Recebe aposentadoria integralmente destinada ao custeio da ILPI Lar São Francisco e medicamentos.',
          },
        ],
      },
      {
        id: 'i-bcomp',
        shortLabel: 'Bloco Comp. • Substituição de Curador (Cond.)',
        fullTitle: 'Bloco Complementar Condicional — Substituição, Remoção ou Alteração de Curador',
        conditional: true,
        questions: [
          {
            id: 'i-bcomp-q1',
            label: '1. Motivo da substituição, prestação de contas e transição dos cuidados:',
            type: 'hybrid',
            options: ['Falecimento do curador', 'Desgaste/Saúde do curador', 'Suspeita de negligência', 'Transição pacífica'],
            defaultChecked: ['Falecimento do curador', 'Transição pacífica'],
            defaultText:
              'Demais familiares manifestam plena concordância com a assunção da curatela por Marcos Souza.',
          },
        ],
      },
      {
        id: 'i-b14',
        shortLabel: 'Bloco 14 • Residente em ILPI/Hospital (Cond.)',
        fullTitle: 'Bloco 14 (Condicional) — Pessoa Residente em ILPI ou Hospital',
        conditional: true,
        questions: [
          {
            id: 'i-b14-q1',
            label: '1. Frequência de visitas familiares e condições institucionais observadas:',
            type: 'hybrid',
            options: ['Visitas Semanais', 'Visitas Esporádicas', 'Ausência de visitas', 'Acolhimento Adequado'],
            defaultChecked: ['Visitas Semanais', 'Acolhimento Adequado'],
            defaultText: 'Equipe técnica da ILPI confirma presença semanal do requerente.',
          },
        ],
      },
    ],
  },
  {
    id: 'socioafetiva-ss',
    name: 'Filiação Socioafetiva e Multiparentalidade (SS)',
    profession: 'servico_social',
    badge: 'Serviço Social',
    subtitle: '3 Roteiros Integrados (Núcleo Socioafetivo, Genitor Residente e Não Residente)',
    intervieweeProfiles: [
      'A — Requerente / Núcleo Socioafetivo',
      'B — Genitor(a) Biológico(a) Residente',
      'C — Genitor(a) Biológico(a) Não Residente',
      'Criança / Adolescente',
    ],
    blocks: [
      {
        id: 's-b1',
        shortLabel: 'Blocos 1–5 • Constituição do Vínculo',
        fullTitle: 'Constituição do Vínculo Socioafetivo e Posse do Estado de Filho',
        completed: true,
        questions: [
          {
            id: 's-b1-q1',
            label: '1. Evidências da posse do estado de filho (nome, trato e fama) e funções parentais exercidas:',
            type: 'hybrid',
            options: ['Trato filial cotidiano', 'Reconhecimento comunitário/escolar', 'Custeio e cuidados diários'],
            defaultChecked: ['Trato filial cotidiano', 'Reconhecimento comunitário/escolar', 'Custeio e cuidados diários'],
            defaultText:
              'Requerente convive com Pedro Henrique desde os 2 anos de idade, sendo reconhecido na escola e família extensa como figura paterna.',
          },
        ],
      },
      {
        id: 's-b2',
        shortLabel: 'Seção B/C • Posição dos Genitores Biológicos',
        fullTitle: 'Posicionamento dos Genitores Biológicos quanto à Multiparentalidade',
        conditional: true,
        questions: [
          {
            id: 's-b2-q1',
            label: '1. Manifestação do(a) genitor(a) biológico(a) entrevistado(a):',
            type: 'hybrid',
            options: ['Favorável', 'Parcialmente favorável', 'Contrário'],
            defaultChecked: ['Favorável'],
            defaultText: 'Genitora biológica residente apoia integralmente o reconhecimento multiparental.',
          },
        ],
      },
    ],
  },
  {
    id: 'alimentos-ss',
    name: 'Alimentos / Revisão / Exoneração / Gravídicos (SS)',
    profession: 'servico_social',
    badge: 'Serviço Social',
    subtitle: 'Blocos 1 a 6 + Anexos Modulares A a F (Versão Completa v0.4)',
    intervieweeProfiles: [
      'Genitor(a) Guardião (Anexo A)',
      'Genitor(a) Alimentante (Anexo B)',
      'Alimentando Maior de Idade (Anexo E)',
      'Gestante — Alimentos Gravídicos (Anexo F)',
    ],
    blocks: [
      {
        id: 'a-b1',
        shortLabel: 'Blocos 1–4 • Necessidades do Beneficiário',
        fullTitle: 'Blocos 1 a 4 — Composição Familiar e Necessidades da Criança/Beneficiário',
        completed: true,
        questions: [
          {
            id: 'a-b1-q1',
            label: '1. Despesas permanentes ou extraordinárias (saúde, educação, cuidados especiais):',
            type: 'hybrid',
            options: ['Tratamento contínuo de saúde', 'Mensalidade/Material escolar', 'Alimentação especial'],
            defaultChecked: ['Tratamento contínuo de saúde', 'Mensalidade/Material escolar'],
            defaultText: 'Gastos mensais médios de R$ 1.480,00 com dois filhos, incluindo medicação para rinite alérgica.',
          },
        ],
      },
      {
        id: 'a-b6',
        shortLabel: 'Bloco 6 • Situação Socioeconômica',
        fullTitle: 'Bloco 6 — Fontes de Renda, Instabilidade Laboral e Despesas Ordinárias',
        questions: [
          {
            id: 'a-b6-q1',
            label: '1. Situação ocupacional e alterações econômicas nos últimos anos:',
            type: 'hybrid',
            options: ['Renda Formal', 'Informalidade / Instabilidade', 'Desemprego', 'Benefício Assistencial'],
            defaultChecked: ['Informalidade / Instabilidade'],
            defaultText: 'Genitora reduziu jornada como autônoma para acompanhar terapia fonoaudiológica do filho caçula.',
          },
        ],
      },
      {
        id: 'a-anexo-a',
        shortLabel: 'Anexo A • Genitor Guardião (Cond.)',
        fullTitle: 'Anexo A (Modular) — Entrevista com o Genitor/Responsável com quem a Criança Reside',
        conditional: true,
        questions: [
          {
            id: 'a-aa-q1',
            label: '1. Impacto dos cuidados cotidianos na rotina laboral e participação não financeira do outro genitor:',
            type: 'narrative',
            defaultText: 'Recusou proposta de emprego noturno por ausência de rede de apoio no período.',
          },
        ],
      },
      {
        id: 'a-anexo-f',
        shortLabel: 'Anexo F • Alimentos Gravídicos (Cond.)',
        fullTitle: 'Anexo F (Condicional) — Alimentos Gravídicos',
        conditional: true,
        questions: [
          {
            id: 'a-af-q1',
            label: '1. Acompanhamento pré-natal, gestação de risco e custos específicos suportados pela gestante:',
            type: 'hybrid',
            options: ['Pré-natal SUS', 'Convênio/Particular', 'Gestação de risco', 'Afastamento laboral'],
            defaultChecked: ['Pré-natal SUS'],
            defaultText: '',
          },
        ],
      },
    ],
  },
  {
    id: 'psicologia-padrao',
    name: 'Entrevista Psicológica (Psicologia — Res. CFP)',
    profession: 'psicologia',
    badge: 'Psicologia',
    subtitle: 'Roteiro Padrão de Família (Adultos e Crianças/Adolescentes — Res. CFP 01/2009 e 06/2019)',
    intervieweeProfiles: [
      'Adulto — Genitor(a) / Responsável',
      'Criança / Adolescente (Escuta Sigilosa)',
      'Terceiro / Rede Familiar',
    ],
    blocks: [
      {
        id: 'p-b1',
        shortLabel: 'I–II • Identificação e Família de Origem',
        fullTitle: 'Abertura, I. Identificação e II. Histórico da Família de Origem',
        completed: true,
        questions: [
          {
            id: 'p-b1-q1',
            label: '1. Abertura, esclarecimento sobre objetivos da avaliação psicológica e sigilo técnico:',
            type: 'hybrid',
            options: ['Esclarecimento realizado', 'Parte compreendeu objetivos', 'Demanda de acolhimento emocional'],
            defaultChecked: ['Esclarecimento realizado', 'Parte compreendeu objetivos'],
            defaultText:
              'Apresentados objetivos da perícia psicológica, papel técnico no processo e limites éticos do sigilo conforme CEPP.',
          },
        ],
      },
      {
        id: 'p-b3',
        shortLabel: 'III • História Pessoal e Conjugalidade',
        fullTitle: 'III. História Pessoal, Conjugalidade, Separação e Expectativas',
        questions: [
          {
            id: 'p-b3-q1',
            label: '1. Dinâmica do vínculo conjugal, processo de separação e repercussões emocionais:',
            type: 'narrative',
            defaultText:
              'Relata desgaste progressivo na comunicação pós-separação, mantendo esforço para preservar o filho dos conflitos adultos.',
          },
        ],
      },
      {
        id: 'p-b4',
        shortLabel: 'IV–V • Filhos, Parentalidade e Visitas',
        fullTitle: 'IV. Filhos (Desenvolvimento, Regras/Limites) e V. Visitas',
        questions: [
          {
            id: 'p-b4-q1',
            label: '1. Percepção sobre desenvolvimento afetivo, rotina de sono/saúde e exercício parental:',
            type: 'hybrid',
            options: ['Vínculo seguro percebido', 'Sinais de ansiedade na criança', 'Abertura para convivência'],
            defaultChecked: ['Vínculo seguro percebido', 'Abertura para convivência'],
            defaultText:
              'Descreve Lucas como comunicativo e afetuoso, com episódios pontuais de agitação na véspera de datas festivas.',
          },
        ],
      },
      {
        id: 'p-bcrianca',
        shortLabel: 'Módulo Criança/Adolesc. (Cond.)',
        fullTitle: 'Roteiro Criança/Adolescente — História Pessoal, Medos, Desejos e Fantasias',
        conditional: true,
        questions: [
          {
            id: 'p-bc-q1',
            label: '1. Síntese técnica da escuta lúdica/entrevista (vedada transcrição literal no laudo):',
            type: 'narrative',
            defaultText:
              'Criança utilizou recursos lúdicos para representar rotina escolar e afetos por ambos os núcleos familiares.',
          },
        ],
      },
    ],
  },
];

export interface TranscriptTurn {
  id: string;
  speaker: 'tecnico' | 'entrevistado';
  speakerLabel: string;
  time: string;
  text: string;
}

export const SIMULATED_AIA_TURNS: TranscriptTurn[] = [
  {
    id: 'tr-1',
    speaker: 'tecnico',
    speakerLabel: 'Técnico(a) (10:14)',
    time: '10:14',
    text: 'Como tem sido a rotina escolar do Lucas nas manhãs de segunda a sexta?',
  },
  {
    id: 'tr-2',
    speaker: 'entrevistado',
    speakerLabel: 'Requerente (10:15)',
    time: '10:15',
    text: '"Eu levo ele às 7h15 na Escola Municipal antes de ir para o trabalho, e minha mãe busca às 11h30."',
  },
  {
    id: 'tr-3',
    speaker: 'tecnico',
    speakerLabel: 'Técnico(a) (10:17)',
    time: '10:17',
    text: 'E nos fins de semana em que ele convive com o pai, como tem ocorrido a retirada e entrega?',
  },
  {
    id: 'tr-4',
    speaker: 'entrevistado',
    speakerLabel: 'Requerente (10:18)',
    time: '10:18',
    text: '"Para evitar discussões, minha mãe faz a entrega na portaria às 9h de sábado e recebe no domingo às 18h. Ele volta tranquilo."',
  },
  {
    id: 'tr-5',
    speaker: 'entrevistado',
    speakerLabel: 'Requerente (10:20)',
    time: '10:20',
    text: '"Trouxe também a carteira de vacinação e o boletim escolar atualizado, caso a senhora queira consultar."',
  },
];
