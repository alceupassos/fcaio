import {
  ArrowUpRight,
  CircleDot,
  LayoutGrid,
  Boxes,
  Gem,
  type LucideIcon,
} from "lucide-react";

export const tickerItems = [
  "Estratégia executiva de IA",
  "Agentes autônomos",
  "Governança & compliance",
  "Diagnóstico de maturidade",
  "Roadmap de 12 meses",
  "Capacitação da liderança",
];

export type AudienceCell = {
  idx: string;
  title: string;
  desc: string;
};

export const audience: AudienceCell[] = [
  {
    idx: "A1",
    title: "CEOs",
    desc: "Que precisam definir uma estratégia clara de IA para toda a operação.",
  },
  {
    idx: "A2",
    title: "Conselhos",
    desc: "Que desejam compreender riscos, oportunidades e exposição competitiva.",
  },
  {
    idx: "A3",
    title: "Empresas em crescimento",
    desc: "Que querem aumentar produtividade sem aumentar a equipe.",
  },
  {
    idx: "A4",
    title: "Grupos empresariais",
    desc: "Que buscam integração entre IA, dados e operações.",
  },
  {
    idx: "A5",
    title: "Empresas familiares",
    desc: "Que precisam modernizar processos sem perder o controle.",
  },
  {
    idx: "A6",
    title: "Fundos de investimento",
    desc: "Que desejam elevar a eficiência operacional das investidas.",
  },
];

export type Phase = {
  num: string;
  title: string;
  desc: string;
  list: string[];
  deliver: string;
};

export const phases: Phase[] = [
  {
    num: "Fase 01",
    title: "Diagnóstico de maturidade",
    desc: "Mapeamento completo da empresa para revelar onde a IA gera retorno mais rápido — e onde ainda há risco.",
    list: [
      "Gargalos e processos repetitivos",
      "Oportunidades de automação",
      "Uso atual de IA e maturidade digital",
      "Riscos operacionais",
    ],
    deliver: "Relatório executivo",
  },
  {
    num: "Fase 02",
    title: "Plano estratégico de IA",
    desc: "Construção de um roadmap de 12 meses que equilibra ganhos rápidos e projetos de fundo.",
    list: [
      "Quick wins e projetos prioritários",
      "ROI esperado e cronograma",
      "Modelo de governança",
      "Equipe necessária",
    ],
    deliver: "Roadmap 12 meses",
  },
  {
    num: "Fase 03",
    title: "Implementação",
    desc: "Acompanhamento da implantação, da prova de conceito à operação em produção.",
    list: [
      "Agentes de IA e automação de processos",
      "IA para atendimento, vendas e RH",
      "IA para operações e gestão",
    ],
    deliver: "Agentes em produção",
  },
  {
    num: "Fase 04",
    title: "Governança e escala",
    desc: "Estrutura para crescer com segurança e medir resultado de forma contínua.",
    list: [
      "Política corporativa de IA",
      "Compliance e segurança",
      "Treinamento e monitoramento",
    ],
    deliver: "Operação sustentável",
  },
];

export const procLegend = [
  "Diagnosticar",
  "Planejar",
  "Implementar",
  "Proteger",
];

export type AreaCard = {
  cls: string;
  icon: LucideIcon;
  title: string;
  desc: string;
  tags: string[];
};

export const areas: AreaCard[] = [
  {
    cls: "c-sales",
    icon: ArrowUpRight,
    title: "IA para Vendas",
    desc: "SDRs inteligentes que qualificam, acompanham e priorizam sem perder o timing.",
    tags: ["Qualificação automática", "Follow-up", "Análise de oportunidades"],
  },
  {
    cls: "c-support",
    icon: CircleDot,
    title: "IA para Atendimento",
    desc: "Agentes conversacionais com suporte contínuo.",
    tags: ["24×7", "Base centralizada"],
  },
  {
    cls: "c-rh",
    icon: LayoutGrid,
    title: "IA para RH",
    desc: "Do recrutamento ao desempenho, com menos atrito operacional.",
    tags: ["Recrutamento", "Onboarding", "Desempenho"],
  },
  {
    cls: "c-ops",
    icon: Boxes,
    title: "IA para Operações",
    desc: "Backoffice e documentos processados em fluxo automatizado.",
    tags: ["Backoffice", "Documentos", "Fluxos"],
  },
  {
    cls: "c-exec",
    icon: Gem,
    title: "IA para Executivos",
    desc: "Dashboards e insights que transformam dado em decisão.",
    tags: ["Dashboards", "Insights", "Monitoramento"],
  },
];

export const agenticCaps = [
  "Executam tarefas de ponta a ponta",
  "Tomam decisões dentro de limites definidos",
  "Monitoram processos continuamente",
  "Coordenam equipes digitais",
  "Operam 24 horas por dia",
];

export const skills = [
  "Telecom",
  "Tecnologia",
  "SaaS",
  "Healthcare",
  "Startups",
  "M&A",
  "Transformação Digital",
  "Growth",
  "Estratégia Corporativa",
];

export type PortfolioRow = {
  idx: string;
  name: string;
  url: string;
  href: string;
  desc: string;
};

export const portfolio: PortfolioRow[] = [
  {
    idx: "P1",
    name: "Strategy AI & M&A",
    url: "strategy.angra.io",
    href: "https://strategy.angra.io",
    desc: "Inteligência aplicada a fusões e aquisições: originação e triagem de alvos, valuation e modelagem financeira, due diligence assistida por IA, teses de crescimento e transformação digital, integração pós-fusão e acompanhamento contínuo da criação de valor.",
  },
  {
    idx: "P2",
    name: "Healthcare Combo Gestão",
    url: "saude.angra.io",
    href: "https://saude.angra.io",
    desc: "Ecossistema digital de saúde com prontuário eletrônico integrado, regulação e fluxo de pacientes, gestão de leitos e agendas, faturamento SUS/convênios e indicadores assistenciais — para prefeituras, hospitais, OSS, APH, clínicas e laboratórios.",
  },
  {
    idx: "P3",
    name: "Cockpit de Gestão Industrial",
    url: "dengo.angra.io",
    href: "https://dengo.angra.io",
    desc: "Plataforma de inteligência operacional para a indústria: OEE e produtividade de linha em tempo real, manutenção preditiva, controle de qualidade, consumo e energia, com dashboards de chão de fábrica que transformam dado em decisão.",
  },
  {
    idx: "P4",
    name: "Cockpit de Gestão Eleitoral",
    url: "candidato.angra.io",
    href: "https://candidato.angra.io",
    desc: "Inteligência e gestão de campanhas políticas: monitoramento de redes e mídia, análise de sentimento e pesquisas, mapeamento territorial de votos, gestão de agenda, equipe e recursos, com painéis estratégicos para o comitê de campanha.",
  },
  {
    idx: "P5",
    name: "BPO com PDV — Simples Nacional",
    url: "bpo.angra.io",
    href: "https://bpo.angra.io",
    desc: "BPO financeiro, contábil e operacional para pequenas e médias empresas: PDV integrado, conciliação bancária, contas a pagar e receber, fluxo de caixa, emissão fiscal e relatórios gerenciais sob o regime do Simples Nacional.",
  },
];

export const urgencyNeg = [
  "Aumento de custos operacionais",
  "Perda gradual de produtividade",
  "Redução de competitividade",
  "Dependência de fornecedores sem estratégia",
];

export const urgencyPos = [
  "Capacidade interna de IA instalada",
  "Vantagens competitivas crescentes",
  "Eficiência operacional mensurável",
  "Decisão informada por dados",
];
