/**
 * Todo o texto do portfólio vive aqui.
 * Edite este arquivo para atualizar nome, bio, competências, projetos e contatos
 * sem precisar mexer nos componentes.
 */

export type SkillLevel = "Avançado" | "Intermediário" | "Básico" | "Em estudo";

export interface Skill {
  name: string;
  level: SkillLevel;
  /** 1 a 4 — usado para desenhar a barra de nível. */
  strength: 1 | 2 | 3 | 4;
  note?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  summary: string;
  skills: Skill[];
}

export interface Certification {
  title: string;
  area: string;
}

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  category: "UI/UX" | "Front-end" | "Estudos";
  year: string;
  description: string;
  stack: string[];
  repoUrl?: string;
  demoUrl?: string;
  cover: "cofre" | "rotina" | "aurora" | "acessibilidade";
}

export const profile = {
  name: "Antônio José Ramos Cunha",
  firstName: "Antônio",
  monogram: "AC",
  role: "Estudante de Engenharia da Computação",
  focus: "UI/UX & Front-end",
  location: "São Luís – Maranhão, Brasil",
  availability: "Disponível para estágio em front-end, UI/UX ou áreas correlatas",
  email: "antoniojose040408@gmail.com",
  linkedin: "https://www.linkedin.com/in/ant%C3%B4nio-jos%C3%A9-ramos-cunha-748ab63a8",
  // TODO: troque pelo link do seu perfil no GitHub.
  github: "https://github.com/",
  headline:
    "Desenho interfaces claras e construo a experiência por trás delas — do wireframe ao componente em React.",
  intro:
    "Graduando em Engenharia da Computação pelo CEUMA, em São Luís (MA), com forte interesse em desenvolvimento de software e design de experiência do usuário.",
};

export const navigation = [
  { id: "sobre", label: "Sobre", index: "01" },
  { id: "competencias", label: "Competências", index: "02" },
  { id: "certificacoes", label: "Certificações", index: "03" },
  { id: "formacao", label: "Formação", index: "04" },
  { id: "projetos", label: "Projetos", index: "05" },
  { id: "contato", label: "Contato", index: "06" },
] as const;

export const about = {
  paragraphs: [
    "Acredito que bons produtos digitais nascem do equilíbrio entre qualidade técnica e uma experiência pensada para as pessoas. É esse encontro que guia meus estudos: entender o problema, desenhar o fluxo e só então escrever o código.",
    "Possuo habilidades em **UI/UX Design**, com foco na criação de interfaces claras, intuitivas e centradas no usuário — organização de layouts, hierarquia visual, prototipação e atenção à usabilidade. Paralelamente, venho aprofundando meus estudos em **Python** e **React**, com o objetivo de unir design e desenvolvimento e transformar conceitos em soluções funcionais, do protótipo à implementação.",
    "Ao longo da graduação, busco consolidar minha base em lógica de programação, resolução de problemas e boas práticas de desenvolvimento, além de manter uma rotina constante de estudos e projetos práticos. Hoje procuro uma oportunidade de estágio onde possa contribuir com esses conhecimentos, aprender com profissionais experientes e crescer por meio de desafios reais.",
  ],
  facts: [
    { label: "Formação", value: "Engenharia da Computação — CEUMA" },
    { label: "Foco", value: "UI/UX Design & desenvolvimento front-end" },
    { label: "Base", value: "São Luís, Maranhão" },
    { label: "Buscando", value: "Estágio em tecnologia" },
  ],
};

export const skillGroups: SkillGroup[] = [
  {
    id: "design",
    title: "Design & Experiência",
    summary: "Pesquisa, estrutura e prototipação de interfaces.",
    skills: [
      { name: "UI/UX Design", level: "Avançado", strength: 4 },
      { name: "Prototipação", level: "Avançado", strength: 4 },
      { name: "Hierarquia visual & layout", level: "Intermediário", strength: 3 },
      { name: "Usabilidade e acessibilidade", level: "Intermediário", strength: 3 },
      { name: "Figma", level: "Intermediário", strength: 3 },
    ],
  },
  {
    id: "desenvolvimento",
    title: "Desenvolvimento",
    summary: "Da lógica ao componente, com atenção ao detalhe.",
    skills: [
      { name: "React", level: "Intermediário", strength: 3 },
      { name: "Tailwind CSS", level: "Intermediário", strength: 3 },
      { name: "HTML & CSS", level: "Intermediário", strength: 3 },
      { name: "Python", level: "Intermediário", strength: 2 },
      { name: "JavaScript", level: "Básico", strength: 2 },
    ],
  },
  {
    id: "fundamentos",
    title: "Fundamentos",
    summary: "A base de engenharia que sustenta as escolhas de produto.",
    skills: [
      { name: "Lógica de programação", level: "Intermediário", strength: 3 },
      { name: "Estruturas de dados", level: "Básico", strength: 2 },
      { name: "Git & GitHub", level: "Básico", strength: 2 },
      { name: "Avaliação de riscos", level: "Básico", strength: 2 },
      { name: "Trabalho em equipe", level: "Intermediário", strength: 3 },
    ],
  },
];

export const certifications: Certification[] = [
  { title: "Python Basics", area: "Programação" },
  {
    title: "Create High-Fidelity Designs and Prototypes in Figma",
    area: "UI/UX Design",
  },
  {
    title: "Building AI Agents – Fundamentals to Advanced",
    area: "Inteligência Artificial",
  },
  { title: "Design de Experiência e Prototipação", area: "UI/UX Design" },
  { title: "Learn Tailwind CSS", area: "Front-end" },
];

export const education = [
  {
    period: "fev 2026 — fev 2031",
    title: "Bacharelado em Engenharia da Computação",
    institution: "Universidade CEUMA",
    location: "São Luís, MA",
    status: "Em andamento",
    description:
      "Formação em engenharia da computação com base em lógica de programação, resolução de problemas e boas práticas de desenvolvimento de software.",
    highlights: [
      "Lógica de programação e resolução de problemas",
      "Boas práticas de desenvolvimento",
      "Projetos práticos paralelos à graduação",
    ],
  },
];

export const projectCategories = ["Todos", "UI/UX", "Front-end", "Estudos"] as const;

export const projects: Project[] = [
  {
    slug: "cofre",
    title: "Cofre",
    subtitle: "Painel financeiro pessoal",
    category: "UI/UX",
    year: "2026",
    description:
      "Estudo de interface para organizar gastos por categoria, com foco em hierarquia visual, estados vazios e leitura rápida de saldo no celular.",
    stack: ["Figma", "Prototipação", "Design System"],
    cover: "cofre",
  },
  {
    slug: "rotina",
    title: "Rotina",
    subtitle: "App de criação de hábitos",
    category: "UI/UX",
    year: "2025",
    description:
      "Fluxo de três toques para criar um hábito: escolher o objetivo, definir a frequência e receber lembretes. Protótipo navegável com testes de usabilidade.",
    stack: ["Figma", "Pesquisa com usuários", "Wireframes"],
    cover: "rotina",
  },
  {
    slug: "aurora",
    title: "Aurora",
    subtitle: "Landing page responsiva",
    category: "Front-end",
    year: "2026",
    description:
      "Página de lançamento construída com React e Tailwind CSS, com componentes reutilizáveis, animações sutis e layout adaptado a celular, tablet e desktop.",
    stack: ["React", "Tailwind CSS", "Vite"],
    cover: "aurora",
  },
  {
    slug: "acessibilidade",
    title: "Formulários acessíveis",
    subtitle: "Estudo de caso de acessibilidade",
    category: "Estudos",
    year: "2025",
    description:
      "Análise de contraste, rótulos, foco visível e mensagens de erro em formulários de cadastro, com uma proposta de padrão acessível para o time.",
    stack: ["HTML semântico", "ARIA", "WCAG"],
    cover: "acessibilidade",
  },
];
