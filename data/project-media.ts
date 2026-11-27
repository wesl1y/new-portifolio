import type { Locale } from "@/lib/locale";

export type ProjectScreenshot = {
  src: string;
  width: number;
  height: number;
  text: Record<Locale, { title: string; alt: string; caption: string }>;
};

export type ProjectMedia = {
  screenshots: ProjectScreenshot[];
  demo?: boolean;
};

// Educ+Saúde excludes individual student/BMI records and account greetings.
// Pequenos Passos contains fictional demo data, as confirmed by the author.
export const projectMedia: Record<string, ProjectMedia> = {
  "educ-saude": { screenshots: [
    {
      src: "/images/educ-saude/coverage-dashboard.png", width: 1851, height: 993,
      text: {
        en: {
          title: "Coverage dashboard",
          alt: "Educ+Saúde dashboard showing an Alagoas coverage map and statewide totals for schools, classes and students",
          caption: "Statewide coverage overview, with a municipal map and consolidated participation indicators.",
        },
        pt: {
          title: "Painel de cobertura",
          alt: "Painel do Educ+Saúde com mapa de cobertura de Alagoas e totais estaduais de escolas, turmas e estudantes",
          caption: "Visão estadual da cobertura, com mapa por município e indicadores consolidados de participação.",
        },
      },
    },
    {
      src: "/images/educ-saude/bmi-prevalence-map.png", width: 1851, height: 993,
      text: {
        en: {
          title: "BMI prevalence by municipality",
          alt: "Educ+Saúde BMI prevalence map by municipality in Alagoas, with statewide participation totals and no municipality selected",
          caption: "Municipal view of BMI prevalence, alongside statewide participation indicators. The capture has no municipality selected and displays no individual student records.",
        },
        pt: {
          title: "Prevalência de IMC por município",
          alt: "Mapa do Educ+Saúde de prevalência de IMC por município de Alagoas, com totais estaduais de participação e nenhum município selecionado",
          caption: "Visão municipal da prevalência de IMC, acompanhada de indicadores estaduais de participação. A captura está sem município selecionado e não exibe registros individuais de estudantes.",
        },
      },
    },
    {
      src: "/images/educ-saude/school-filters.png", width: 1851, height: 993,
      text: {
        en: {
          title: "School filters",
          alt: "Educ+Saúde school search with regional education office and municipality filters, without individual student records",
          caption: "School search and filtering by regional education office and municipality.",
        },
        pt: {
          title: "Filtros de escolas",
          alt: "Busca de escolas do Educ+Saúde com filtros de gerência regional e município, sem registros individuais de estudantes",
          caption: "Busca de escolas e filtros por gerência regional de educação e município.",
        },
      },
    },
    {
      src: "/images/educ-saude/data-export.png", width: 1851, height: 993,
      text: {
        en: {
          title: "Data export",
          alt: "Educ+Saúde export interface with school selection and an export spreadsheet button; no spreadsheet contents are displayed",
          caption: "School selection for spreadsheet exports. The capture shows the interface, without exported records.",
        },
        pt: {
          title: "Exportação de dados",
          alt: "Interface de exportação do Educ+Saúde com seleção de escolas e botão de exportar planilha, sem exibir o conteúdo da planilha",
          caption: "Seleção de escolas para exportação de planilhas. A captura mostra a interface, sem os registros exportados.",
        },
      },
    },
  ] },
  "escola-10": {
    screenshots: [
      {
        src: "/images/escola-10/login-portal.png", width: 1845, height: 991,
        text: {
          en: {
            title: "Sign-in portal",
            alt: "Escola 10 sign-in screen with product branding and empty CPF and password fields",
            caption: "Escola 10 access portal, showing the system's visual identity and an authentication form with no credentials entered.",
          },
          pt: {
            title: "Portal de acesso",
            alt: "Tela de acesso do Escola 10 com identidade visual do sistema e campos de CPF e senha vazios",
            caption: "Portal de acesso do Escola 10, com a identidade visual do sistema e formulário de autenticação sem credenciais preenchidas.",
          },
        },
      },
    ],
  },
  "passagem-de-turno": {
    screenshots: [
      {
        src: "/images/passagem-de-turno/shift-receipt.png", width: 1845, height: 991,
        text: {
          en: {
            title: "Receive a shift",
            alt: "Shift handover dialog with a general report, pending event selection, notes for the incoming shift and a confirmation action",
            caption: "Event transfer between shifts, with a general report, pending event selection and notes from the incoming shift.",
          },
          pt: {
            title: "Recebimento de turno",
            alt: "Janela de passagem de turno com relatório geral, seleção de ocorrências pendentes, observações do recebimento e ação de confirmação",
            caption: "Transferência de ocorrências entre turnos, com relatório geral, seleção de pendências e observações do recebimento.",
          },
        },
      },
    ],
  },
  "avalies": {
    screenshots: [
      {
        src: "/images/avalies/overview-dashboard.png", width: 1845, height: 991,
        text: {
          en: {
            title: "Overview dashboard",
            alt: "AVALIES overview dashboard with navigation for assessments, instruments, institutions and users, showing empty current and upcoming assessment lists",
            caption: "Overview of current and upcoming assessments, with access to the system's management modules.",
          },
          pt: {
            title: "Painel inicial",
            alt: "Painel inicial do AVALIES com navegação para avaliações, instrumentos, instituições e usuários e listas vazias de avaliações em andamento e próximas avaliações",
            caption: "Visão das avaliações em andamento e das próximas avaliações, com acesso aos módulos de gestão do sistema.",
          },
        },
      },
      {
        src: "/images/avalies/assessment-instruments.png", width: 1845, height: 991,
        text: {
          en: {
            title: "Assessment instruments",
            alt: "AVALIES assessment instrument list with search, sorting, filters and actions to create, view and delete instruments",
            caption: "Assessment instrument management, with search, sorting, filters and actions to create, view and delete records.",
          },
          pt: {
            title: "Instrumentos avaliativos",
            alt: "Lista de instrumentos avaliativos do AVALIES com busca, ordenação, filtros e ações de criar, visualizar e excluir instrumentos",
            caption: "Gestão de instrumentos avaliativos, com busca, ordenação, filtros e ações de criação, consulta e exclusão de registros.",
          },
        },
      },
      {
        src: "/images/avalies/institutions.png", width: 1845, height: 991,
        text: {
          en: {
            title: "Institutions",
            alt: "AVALIES institution directory showing institution names, abbreviations, cities and record management actions",
            caption: "Institution directory with search, abbreviations, cities and actions to create, view, edit and delete records.",
          },
          pt: {
            title: "Instituições",
            alt: "Cadastro de instituições do AVALIES com nomes das instituições, abreviações, cidades e ações de gestão dos registros",
            caption: "Cadastro de instituições com busca, abreviações, cidades e ações de criação, consulta, edição e exclusão de registros.",
          },
        },
      },
      {
        src: "/images/avalies/users-demo.png", width: 1845, height: 991,
        text: {
          en: {
            title: "Users · fictional data",
            alt: "AVALIES user management demonstration with fictional names, CPF numbers and employee registration numbers",
            caption: "User management demonstration with fictional names, CPF numbers and employee registration numbers. The interface includes search, pagination and user registration.",
          },
          pt: {
            title: "Usuários · dados fictícios",
            alt: "Demonstração da gestão de usuários do AVALIES com nomes, CPFs e matrículas fictícios",
            caption: "Demonstração da gestão de usuários com nomes, CPFs e matrículas fictícios. A interface inclui busca, paginação e cadastro de usuários.",
          },
        },
      },
    ],
  },
  "pequenos-passos": {
    demo: true,
    screenshots: [
      {
        src: "/images/pequenos-passos/welcome-sign-in.png", width: 720, height: 1600,
        text: {
          en: { title: "Welcome & sign in", alt: "Pequenos Passos welcome screen with an educator greeting and sign-in form", caption: "Welcome screen for educators, with sign-in, account registration and password recovery." },
          pt: { title: "Boas-vindas e acesso", alt: "Tela de boas-vindas do Pequenos Passos com saudação ao educador e formulário de acesso", caption: "Entrada do educador, com acesso à conta, cadastro e recuperação de senha." },
        },
      },
      {
        src: "/images/pequenos-passos/platform-administration.png", width: 720, height: 1600,
        text: {
          en: { title: "Platform administration", alt: "Pequenos Passos super administrator panel with fictional schools and summary counts", caption: "School administration, with search, new school registration and an overview of schools, students and classes." },
          pt: { title: "Administração geral", alt: "Painel de superadministrador do Pequenos Passos com escolas fictícias e contadores gerais", caption: "Administração de escolas, com busca, novo cadastro e visão geral de escolas, alunos e turmas." },
        },
      },
      {
        src: "/images/pequenos-passos/school-management.png", width: 720, height: 1600,
        text: {
          en: { title: "School management", alt: "Pequenos Passos demo school dashboard with class and student totals and management shortcuts", caption: "School dashboard with totals and shortcuts to classes, students, teachers, metrics, history and reports." },
          pt: { title: "Gestão da escola", alt: "Painel de uma escola demonstrativa do Pequenos Passos com totais de turmas e alunos e atalhos de gestão", caption: "Painel da escola com totais e atalhos para turmas, alunos, professores, métricas, histórico e relatórios." },
        },
      },
      {
        src: "/images/pequenos-passos/quick-actions.png", width: 720, height: 1600,
        text: {
          en: { title: "Quick actions & classes", alt: "Pequenos Passos school management shortcuts and an active class card using demo data", caption: "Quick management actions and access to active classes." },
          pt: { title: "Ações rápidas e turmas", alt: "Atalhos de gestão do Pequenos Passos e cartão de turma ativa com dados de demonstração", caption: "Ações rápidas de gestão e acesso às turmas ativas da escola." },
        },
      },
      {
        src: "/images/pequenos-passos/class-overview.png", width: 720, height: 1600,
        text: {
          en: { title: "Class overview", alt: "Pequenos Passos demo class with active metrics, assigned teachers and fictional students awaiting assessment", caption: "Class overview combining active assessment metrics, assigned teachers and each student's assessment status." },
          pt: { title: "Visão da turma", alt: "Turma demonstrativa do Pequenos Passos com métricas ativas, professores vinculados e alunos fictícios aguardando avaliação", caption: "Visão da turma com métricas de avaliação ativas, professores vinculados e situação de avaliação de cada aluno." },
        },
      },
      {
        src: "/images/pequenos-passos/school-metrics.png", width: 720, height: 1600,
        text: {
          en: { title: "Assessment metrics", alt: "Pequenos Passos school metrics for letter recognition, number recognition and motor coordination", caption: "School-specific assessment metrics, with creation, editing and active/inactive filters." },
          pt: { title: "Métricas de avaliação", alt: "Métricas do Pequenos Passos para reconhecimento de letras, reconhecimento de números e coordenação motora", caption: "Métricas de avaliação por escola, com criação, edição e filtros de métricas ativas e inativas." },
        },
      },
      {
        src: "/images/pequenos-passos/student-assessment.png", width: 720, height: 1600,
        text: {
          en: { title: "Student assessment", alt: "Pequenos Passos assessment form using a five-point emoji scale with fictional student results", caption: "Assessment by metric, using a five-point visual scale for areas such as color recognition, vowel recognition and socialization." },
          pt: { title: "Avaliação do aluno", alt: "Formulário do Pequenos Passos com escala de cinco emojis e resultados fictícios de avaliação", caption: "Avaliação por métrica, com escala visual de cinco níveis para áreas como reconhecimento de cores, vogais e socialização." },
        },
      },
      {
        src: "/images/pequenos-passos/assessment-history.png", width: 720, height: 1600,
        text: {
          en: { title: "Assessment history", alt: "Pequenos Passos searchable assessment history with fictional students, dates and average scores", caption: "Searchable assessment history showing the class, evaluator, date, metric count and average score." },
          pt: { title: "Histórico de avaliações", alt: "Histórico pesquisável do Pequenos Passos com alunos fictícios, datas e médias de avaliação", caption: "Histórico pesquisável de avaliações, com turma, avaliador, data, quantidade de métricas e média." },
        },
      },
      {
        src: "/images/pequenos-passos/assessment-details.png", width: 764, height: 1600,
        text: {
          en: { title: "Assessment details", alt: "Pequenos Passos assessment detail sheet with a fictional student and scores for emotion, programming and socialization", caption: "Assessment details, including student, class, evaluator, date and the result for each metric." },
          pt: { title: "Detalhes da avaliação", alt: "Detalhes de avaliação do Pequenos Passos com aluno fictício e notas de emoção, programação e socialização", caption: "Consulta da avaliação com aluno, turma, avaliador, data e resultado de cada métrica." },
        },
      },
      {
        src: "/images/pequenos-passos/edit-assessment.png", width: 749, height: 1600,
        text: {
          en: { title: "Edit assessment", alt: "Pequenos Passos assessment editing screen with metric ratings, optional notes and a save button", caption: "Assessment editing with visual ratings, optional notes and a save action." },
          pt: { title: "Editar avaliação", alt: "Edição de avaliação do Pequenos Passos com notas por métrica, observações opcionais e botão de salvar", caption: "Edição das notas por escala visual, com observações opcionais e salvamento da avaliação." },
        },
      },
      {
        src: "/images/pequenos-passos/report-builder.png", width: 720, height: 1600,
        text: {
          en: { title: "Report builder", alt: "Pequenos Passos report setup with dates, individual and class reports, class comparison and metric selection", caption: "Report setup by period and metrics, with individual, class and class comparison options." },
          pt: { title: "Configurar relatórios", alt: "Configuração de relatórios do Pequenos Passos com período, relatório individual, relatório da turma, comparação de turmas e métricas", caption: "Configuração de relatórios por período e métricas, com opções individual, por turma e comparação de turmas." },
        },
      },
      {
        src: "/images/pequenos-passos/individual-report.png", width: 720, height: 1600,
        text: {
          en: { title: "Individual report", alt: "Pequenos Passos individual demo report with PDF export, general statistics, progress and performance by metric", caption: "Individual report with general statistics, progress, performance by metric and PDF export." },
          pt: { title: "Relatório individual", alt: "Relatório individual demonstrativo do Pequenos Passos com exportação em PDF, estatísticas gerais, progresso e desempenho por métrica", caption: "Relatório individual com estatísticas gerais, progresso, desempenho por métrica e exportação em PDF." },
        },
      },
    ],
  },
};
