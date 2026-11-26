export type Project = {
  name: string;
  slug: string;
  art: "architecture" | "signal" | "orbit" | "matrix";
  context: string;
  category: string;
  description: string;
  impact?: string;
  technologies: string[];
  pending?: boolean;
};

// Conteúdo confirmado no currículo fornecido em 26/11/2026.
export const profile = {
  name: "Weslly Vitor",
  firstName: "Weslly",
  lastName: "Vitor",
  fullName: "Weslly Vitor Gomes Rocha Silva",
  role: "Software Development Engineer",
  focus: "APIs REST · Integração de sistemas",
  location: "Maceió, Alagoas",
  availability: "Disponível para atuação presencial ou híbrida",
  email: "weslly1234vitor@gmail.com",
  phone: "(82) 9 8173-9990",
  phoneHref: "+5582981739990",
  linkedin: "",
  github: "",
  resume: "/curriculo-weslly-vitor.pdf",
  introduction: "Software Development Engineer e bacharel em Ciência da Computação, com foco em APIs REST, integração de sistemas e dados consistentes.",
  biography: "Atuo com Java, Quarkus, Spring Boot, PHP/Laravel e Python, do entendimento das regras de negócio à implementação e sustentação de sistemas em produção.",
  approach: "Experiência com arquitetura de aplicações, autenticação e autorização, tratamento de falhas e consistência transacional. Trabalho com colaboração, proatividade e autonomia da análise à entrega.",
};

export const projects: Project[] = [
  {
    name: "Educ+Saúde", slug: "educ-saude", art: "orbit",
    context: "SEDUC · Alagoas", category: "Desenvolvimento e manutenção",
    description: "Desenvolvimento e manutenção de sistema em produção com PHP, Laravel e MySQL, incluindo funcionalidades e consultas para processamento e acompanhamento de informações.",
    impact: "407 escolas · mais de 168 mil alunos · 724 usuários",
    technologies: ["PHP", "Laravel", "MySQL"],
  },
  {
    name: "Escola 10", slug: "escola-10", art: "architecture",
    context: "SEDUC · Alagoas", category: "Sustentação e evolução",
    description: "Investigação de incidentes, correções em produção e automação de rotinas SQL para validação, análise e correção de dados em MySQL.",
    impact: "Sistema utilizado por mais de 120 mil alunos",
    technologies: ["MySQL", "SQL", "Automação", "Sustentação"],
  },
  {
    name: "Pequenos Passos", slug: "pequenos-passos", art: "signal",
    context: "TCC · Universidade Afya", category: "Back-End de aplicativo mobile",
    description: "Back-end em Java e Spring Boot, com APIs REST e arquitetura multi-tenant. Autenticação JWT e autorização por papéis para organizar o acesso à aplicação.",
    technologies: ["Java", "Spring Boot", "Multi-tenant", "JWT", "RBAC"],
  },
  {
    name: "Passagem de turno", slug: "passagem-de-turno", art: "matrix",
    context: "Residência BRISA/UFAL · Equatorial Energia", category: "Arquitetura e desenvolvimento",
    description: "Definição da arquitetura de sistema corporativo de passagem de turno 24×7 para o Centro de Operações Integradas, com regras de negócio, controle de acesso, criptografia e auditoria.",
    technologies: ["Arquitetura", "RBAC", "Criptografia", "Auditoria"],
  },
  // Projetos citados anteriormente pelo usuário; detalhes adiados a pedido dele.
  { name: "CondoTech", slug: "condotech", art: "architecture", context: "Projeto selecionado", category: "Conteúdo em preparação", description: "Mais informações sobre este projeto serão adicionadas em breve.", technologies: [], pending: true },
  { name: "SisHOSP", slug: "sishosp", art: "signal", context: "Projeto selecionado", category: "Conteúdo em preparação", description: "Mais informações sobre este projeto serão adicionadas em breve.", technologies: [], pending: true },
  { name: "AVALIES", slug: "avalies", art: "matrix", context: "Projeto selecionado", category: "Conteúdo em preparação", description: "Mais informações sobre este projeto serão adicionadas em breve.", technologies: [], pending: true },
];

export const experiences = [
  {
    id: "seduc-analyst",
    organization: "Secretaria de Estado da Educação — SEDUC",
    role: "Analista de Sistemas / Desenvolvedor Back-End",
    period: "set. 2025 — out. 2026",
    location: "Alagoas",
    contributions: [
      "Sustentação e evolução do Escola 10, utilizado por mais de 120 mil alunos, com investigação de incidentes e correções em produção.",
      "Consultas SQL e rotinas de automação em MySQL para validação, análise e correção de dados.",
      "Correção de inconsistências que impediam mais de 18 mil alunos de receber benefícios, contribuindo para a liberação de pagamentos a mais de 2 mil estudantes.",
    ],
    technologies: ["MySQL", "SQL", "Automação", "Regras de negócio"],
  },
  {
    id: "brisa-residency",
    organization: "Residência Tecnológica — BRISA/UFAL",
    role: "Analista de Sistemas / Desenvolvedor",
    period: "nov. 2025 — mai. 2026",
    location: "Alagoas",
    contributions: [
      "Liderança na definição da arquitetura de um sistema de passagem de turno 24×7 para o Centro de Operações Integradas da Equatorial Energia.",
      "Modelagem de regras de negócio e implementação de controle de acesso por papéis (RBAC), criptografia e trilhas de auditoria.",
      "Participação nas decisões técnicas e na estruturação da solução, com foco em segurança, organização e manutenibilidade.",
    ],
    technologies: ["Arquitetura", "RBAC", "Criptografia", "Auditoria"],
  },
  {
    id: "innovadata-engineer",
    organization: "InnovaData",
    role: "Engenheiro de Software",
    period: "dez. 2024 — dez. 2025",
    location: "Alagoas",
    contributions: [
      "Desenvolvimento de API REST em Java e Quarkus para integrar um sistema hospitalar legado em Firebird com PostgreSQL.",
      "Serviços de recebimento, validação e transformação de dados para garantir integridade e consistência nas operações.",
      "Investigação e correção de falhas de integração, considerando regras de negócio, transações e integridade referencial entre sistemas heterogêneos.",
    ],
    technologies: ["Java", "Quarkus", "APIs REST", "Firebird", "PostgreSQL"],
  },
  {
    id: "seduc-internship",
    organization: "Secretaria de Estado da Educação — SEDUC",
    role: "Desenvolvedor de Sistemas — Estágio",
    period: "jan. 2023 — set. 2025",
    location: "Alagoas",
    contributions: [
      "Desenvolvimento e manutenção do Educ+Saúde em PHP, Laravel e MySQL, atendendo 407 escolas, mais de 168 mil alunos e 724 usuários.",
      "Implementação de funcionalidades e consultas para processamento e acompanhamento de informações em um sistema em produção.",
    ],
    technologies: ["PHP", "Laravel", "MySQL"],
  },
];

export const education = {
  course: "Bacharelado em Ciência da Computação",
  institution: "Universidade Afya",
  period: "jan. 2022 — jun. 2026",
  location: "Alagoas",
  thesis: "Pequenos Passos",
  extension: ["IniciaTech", "Escudo Digital", "Conexão Solidária"],
};

export const skillGroups = [
  { id: "languages", title: "Linguagens e Back-End", skills: ["Java", "JavaScript", "PHP", "Python", "Node.js (conhecimento)"] },
  { id: "frameworks", title: "Frameworks e APIs", skills: ["Spring Boot", "Quarkus", "Laravel", "APIs REST", "Integração de sistemas"] },
  { id: "architecture", title: "Arquitetura e qualidade", skills: ["Clean Code", "SOLID", "Design Patterns", "MVC", "Tratamento de falhas"] },
  { id: "databases", title: "Bancos de dados", skills: ["PostgreSQL", "MySQL", "Firebird", "SQL", "Consistência transacional"] },
  { id: "tools", title: "Ferramentas e segurança", skills: ["Git", "Docker", "Linux", "JWT", "RBAC", "Criptografia", "Auditoria"] },
  { id: "methods", title: "Metodologias e idiomas", skills: ["Desenvolvimento ágil", "Colaboração em equipe", "Inglês avançado"] },
];
