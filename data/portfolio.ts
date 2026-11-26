export type Project = {
  name: string;
  slug: string;
  art: "architecture" | "signal" | "orbit" | "matrix";
};

// Nomes fornecidos pelo usuário. Descrições, funções, links e imagens reais ainda não foram fornecidos.
export const projects: Project[] = [
  { name: "CondoTech", slug: "condotech", art: "architecture" },
  { name: "SisHOSP", slug: "sishosp", art: "signal" },
  { name: "Educ+Saúde", slug: "educ-saude", art: "orbit" },
  { name: "AVALIES", slug: "avalies", art: "matrix" },
];

// Preencha apenas com dados reais antes de publicar como portfólio definitivo.
export const profile = {
  name: "Wesley Vitor",
  email: "",
  linkedin: "",
  github: "",
};
