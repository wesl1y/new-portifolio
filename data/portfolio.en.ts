import { education, experiences, profile, projects, skillGroups, type Project } from "@/data/portfolio";

const projectTranslations: Record<string, Pick<Project, "context" | "category" | "description" | "technologies" | "details" | "concepts"> & { name?: string; impact?: string }> = {
  "educ-saude": {
    context: "SEDUC · Alagoas", category: "Development & maintenance",
    description: "Development and maintenance of a production system using PHP, Laravel and MySQL, including features and queries for processing and tracking information.",
    impact: "407 schools · over 168,000 students · 724 users",
    technologies: ["PHP", "Laravel", "MySQL"],
  },
  "escola-10": {
    context: "SEDUC · Alagoas", category: "Production support & enhancement",
    description: "Incident investigation, production fixes and automated SQL routines for data validation, analysis and correction in MySQL.",
    impact: "A system used by over 120,000 students",
    technologies: ["MySQL", "SQL", "Automation", "Production support"],
  },
  "pequenos-passos": {
    context: "Final-year project · Universidade Afya", category: "Mobile application back-end",
    description: "Java and Spring Boot back-end for a child development tracking app, with REST APIs, multi-tenant architecture, JWT authentication and role-based authorization.",
    technologies: ["Java", "Spring Boot", "Multi-tenant", "JWT", "RBAC"],
  },
  "passagem-de-turno": {
    name: "Shift Handover", context: "BRISA/UFAL Residency · Equatorial Energia", category: "Architecture & development",
    description: "Architecture definition for a 24/7 corporate shift handover system for the Integrated Operations Center, including business rules, access control, encryption and audit trails.",
    technologies: ["Architecture", "RBAC", "Encryption", "Audit trails"],
  },
  condotech: {
    context: "Condominium management", category: "Mobile & back-end",
    description: "Condominium management platform with a mobile app and its own back-end to centralize information and digitize administrative processes.",
    details: [
      "Development of a condominium management platform with a mobile app and its own back-end, focused on centralizing information and digitizing condominium administration processes.",
      "The project supports different access levels, including residents, administrators (condominium managers) and super administrators, with features organized by user profile.",
      "For the back-end, I develop APIs using Java and Spring Boot, with JWT authentication, role-based authorization (RBAC) and PostgreSQL persistence. For the front-end, I use React Native, Expo and TypeScript to build the mobile app.",
    ],
    concepts: [
      "Java 21 and Spring Boot.",
      "React Native, Expo and TypeScript.",
      "PostgreSQL.",
      "REST APIs.",
      "JWT/RBAC authentication and authorization.",
      "Architecture supporting multiple users.",
      "Mobile and back-end development.",
      "Git and application integration.",
    ],
    technologies: ["Java 21", "Spring Boot", "React Native", "Expo", "TypeScript", "PostgreSQL"],
  },
  sishosp: {
    context: "Hospital systems integration", category: "APIs & legacy systems",
    description: "REST API using Java and Quarkus to integrate Firebird and PostgreSQL, receiving JSON requests from a client system built in C++.",
    details: [
      "Development of a REST API using Java and Quarkus to integrate a legacy hospital system built on Firebird with a new PostgreSQL structure.",
      "The solution receives JSON requests from a client system developed in C++, validating, transforming and persisting data across different technologies.",
      "Work on integration services, failure handling, information validation, transactional consistency and data integrity.",
    ],
    concepts: [
      "Java 21 and Quarkus.",
      "REST APIs and JSON communication.",
      "PostgreSQL and Firebird.",
      "Legacy systems integration.",
      "Data validation and transformation.",
      "Exception handling and transactional consistency.",
      "Maven and Git.",
    ],
    technologies: ["Java 21", "Quarkus", "PostgreSQL", "Firebird", "REST APIs", "JSON"],
  },
  avalies: {
    context: "Assessment management", category: "Dashboard & records",
    description: "Assessment administration interface with an overview dashboard, assessment instruments, institution records and user management.",
    technologies: [],
  },
};

type ExperienceTranslation = Pick<typeof experiences[number], "organization" | "role" | "period" | "contributions" | "technologies">;
const experienceTranslations: Record<string, ExperienceTranslation> = {
  "seduc-analyst": {
    organization: "State Department of Education — SEDUC",
    role: "Systems Analyst / Back-End Developer",
    period: "Sep 2025 — Oct 2026",
    contributions: [
      "Production support and enhancement of Escola 10, used by over 120,000 students, including incident investigation and production fixes.",
      "SQL queries and MySQL automation routines for data validation, analysis and correction.",
      "Corrected data inconsistencies preventing over 18,000 students from receiving benefits, contributing to the release of payments for over 2,000 students.",
    ],
    technologies: ["MySQL", "SQL", "Automation", "Business rules"],
  },
  "brisa-residency": {
    organization: "Technology Residency — BRISA/UFAL",
    role: "Systems Analyst / Developer",
    period: "Nov 2025 — May 2026",
    contributions: [
      "Led the architecture definition of a 24/7 shift handover system for Equatorial Energia's Integrated Operations Center.",
      "Modeled business rules and implemented role-based access control (RBAC), encryption and audit trails.",
      "Contributed to technical decisions and solution structure, focusing on security, organization and maintainability.",
    ],
    technologies: ["Architecture", "RBAC", "Encryption", "Audit trails"],
  },
  "innovadata-engineer": {
    organization: "InnovaData",
    role: "Software Engineer",
    period: "Dec 2024 — Dec 2025",
    contributions: [
      "Developed a REST API using Java and Quarkus to integrate a legacy hospital system on Firebird with PostgreSQL.",
      "Built data ingestion, validation and transformation services to ensure operational integrity and consistency.",
      "Investigated and fixed integration failures, considering business rules, transactions and referential integrity across heterogeneous systems.",
    ],
    technologies: ["Java", "Quarkus", "REST APIs", "Firebird", "PostgreSQL"],
  },
  "seduc-internship": {
    organization: "State Department of Education — SEDUC",
    role: "Systems Developer — Internship",
    period: "Jan 2023 — Sep 2025",
    contributions: [
      "Developed and maintained Educ+Saúde using PHP, Laravel and MySQL, serving 407 schools, over 168,000 students and 724 users.",
      "Implemented features and queries for processing and tracking information in a production system.",
    ],
    technologies: ["PHP", "Laravel", "MySQL"],
  },
};

const skillTranslations: Record<string, Omit<typeof skillGroups[number], "id">> = {
  languages: { title: "Languages & back-end", skills: ["Java", "JavaScript", "PHP", "Python", "Node.js (knowledge)"] },
  frameworks: { title: "Frameworks & APIs", skills: ["Spring Boot", "Quarkus", "Laravel", "REST APIs", "Systems integration"] },
  architecture: { title: "Architecture & quality", skills: ["Clean Code", "SOLID", "Design Patterns", "MVC", "Failure handling"] },
  databases: { title: "Databases", skills: ["PostgreSQL", "MySQL", "Firebird", "SQL", "Transactional consistency"] },
  tools: { title: "Tools & security", skills: ["Git", "Docker", "Linux", "JWT", "RBAC", "Encryption", "Audit trails"] },
  methods: { title: "Methods & languages", skills: ["Agile development", "Team collaboration", "Advanced English"] },
};

export const englishPortfolio = {
  profile: {
    ...profile,
    focus: "REST APIs · Systems integration",
    availability: "Available for on-site or hybrid roles",
    introduction: "Software Development Engineer with a bachelor's degree in Computer Science, focused on REST APIs, systems integration and consistent data.",
    biography: "I work with Java, Quarkus, Spring Boot, PHP/Laravel and Python, from understanding business requirements to implementing and maintaining production systems.",
    approach: "Experience in application architecture, authentication and authorization, failure handling and transactional consistency. I bring collaboration, initiative and autonomy from analysis to delivery.",
  },
  projects: projects.map((project) => {
    const translation = projectTranslations[project.slug];
    if (!translation) throw new Error(`Missing project translation: ${project.slug}`);
    return { ...project, ...translation };
  }),
  experiences: experiences.map((experience) => {
    const translation = experienceTranslations[experience.id];
    if (!translation) throw new Error(`Missing experience translation: ${experience.id}`);
    return { ...experience, ...translation };
  }),
  education: { ...education, course: "Bachelor's Degree in Computer Science", period: "Jan 2022 — Jun 2026" },
  skillGroups: skillGroups.map((group) => {
    const translation = skillTranslations[group.id];
    if (!translation) throw new Error(`Missing skills translation: ${group.id}`);
    return { ...group, ...translation };
  }),
};
