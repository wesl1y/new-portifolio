export type Project = {
  name: string;
  slug: string;
  art: "architecture" | "signal" | "orbit" | "matrix";
  context: string;
  category: string;
  description: string;
  details?: string[];
  concepts?: string[];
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
  resumeEnglish: "/curriculo-weslly-vitor-en.pdf",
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
    description: "Back-end do aplicativo de acompanhamento do desenvolvimento infantil, em Java e Spring Boot. APIs REST, arquitetura multi-tenant, autenticação JWT e autorização por papéis.",
    technologies: ["Java", "Spring Boot", "Multi-tenant", "JWT", "RBAC"],
  },
  {
    name: "Passagem de turno", slug: "passagem-de-turno", art: "matrix",
    context: "Residência BRISA/UFAL · Equatorial Energia", category: "Arquitetura e desenvolvimento",
    description: "Definição da arquitetura de sistema corporativo de passagem de turno 24×7 para o Centro de Operações Integradas, com regras de negócio, controle de acesso, criptografia e auditoria.",
    technologies: ["Arquitetura", "RBAC", "Criptografia", "Auditoria"],
  },
  // Descrições fornecidas pelo autor em 27/11/2026; sem capturas de tela.
  {
    name: "CondoTech", slug: "condotech", art: "architecture",
    context: "Gestão condominial", category: "Mobile e Back-End",
    description: "Plataforma de gestão condominial com aplicativo mobile e back-end próprio para centralizar informações e digitalizar processos administrativos.",
    details: [
      "Desenvolvimento de uma plataforma de gestão condominial com aplicativo mobile e Back-End próprio, voltada à centralização de informações e à digitalização de processos administrativos de condomínios.",
      "O projeto contempla diferentes níveis de acesso, incluindo moradores, administradores (síndicos) e superadministradores, com funcionalidades organizadas por perfil de usuário.",
      "No Back-End, desenvolvo APIs utilizando Java e Spring Boot, com autenticação JWT, autorização baseada em papéis (RBAC) e persistência de dados em PostgreSQL. No Front-End, utilizo React Native, Expo e TypeScript para construção da aplicação mobile.",
    ],
    concepts: [
      "Java 21 e Spring Boot.",
      "React Native, Expo e TypeScript.",
      "PostgreSQL.",
      "APIs REST.",
      "Autenticação e autorização JWT/RBAC.",
      "Arquitetura multiusuário.",
      "Desenvolvimento Mobile e Back-End.",
      "Git e integração entre aplicações.",
    ],
    technologies: ["Java 21", "Spring Boot", "React Native", "Expo", "TypeScript", "PostgreSQL"],
  },
  {
    name: "SisHOSP", slug: "sishosp", art: "signal",
    context: "Integração hospitalar", category: "APIs e sistemas legados",
    description: "API REST em Java e Quarkus para integrar Firebird e PostgreSQL, recebendo requisições JSON de um sistema cliente em C++.",
    details: [
      "Desenvolvimento de uma API REST utilizando Java e Quarkus para integração entre um sistema hospitalar legado, desenvolvido com Firebird, e uma nova estrutura baseada em PostgreSQL.",
      "A solução recebe requisições JSON de um sistema cliente desenvolvido em C++, realizando validação, transformação e persistência de dados entre diferentes tecnologias.",
      "Atuação na implementação de serviços de integração, tratamento de falhas, validação de informações e garantia de consistência transacional e integridade dos dados.",
    ],
    concepts: [
      "Java 21 e Quarkus.",
      "APIs REST e comunicação via JSON.",
      "PostgreSQL e Firebird.",
      "Integração entre sistemas legados.",
      "Validação e transformação de dados.",
      "Tratamento de exceções e consistência transacional.",
      "Maven e Git.",
    ],
    technologies: ["Java 21", "Quarkus", "PostgreSQL", "Firebird", "APIs REST", "JSON"],
  },
  // Resumo baseado nas telas fornecidas; tecnologias e participação não presumidas.
  {
    name: "AVALIES", slug: "avalies", art: "matrix",
    context: "Gestão de avaliações", category: "Painel e cadastros",
    description: "Interface de administração de avaliações com painel de acompanhamento, instrumentos avaliativos, cadastro de instituições e gestão de usuários.",
    technologies: [],
  },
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
