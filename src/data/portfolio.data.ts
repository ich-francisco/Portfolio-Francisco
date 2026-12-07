import type { PortfolioData } from "@/domain/portfolio/portfolio.types";
import { assertValidPortfolioData } from "@/domain/portfolio/portfolio.validator";

const rawPortfolioData: PortfolioData = {
  navigation: [
    { id: "inicio", label: "Início" },
    { id: "sobre", label: "Sobre" },
    { id: "projetos", label: "Projetos" },
    { id: "contato", label: "Contato" },
  ],
  profile: {
    monogram: "FO",
    name: "Francisco Oliveira",
    role: "Engenheiro de Software Full-Stack & Mobile",
    tagline:
      "Arquitetando sistemas escaláveis e construindo experiências digitais intuitivas através de código limpo.",
    highlightStack: [
      "React / Next.js",
      "TypeScript",
      "Flutter",
      "Dart",
      "Axum",
      "Rust",
      "Docker",
      "MongoDB",
      "Firebase"
    ],
    primaryCtaLabel: "Ver Projetos",
    primaryCtaHref: "#projetos",
    bioTitle: "Sobre Mim",
    bio: "Sou um engenheiro de software disciplinado com foco no desenvolvimento de aplicações web e mobile robustas e escaláveis. Minha atuação combina interfaces elegantes, fluidas e responsivas com arquiteturas eficientes e seguras no back-end. Sou apaixonado por código limpo, otimização de performance e uso pragmático de tecnologias modernas para resolver problemas complexos.",
  },
  educationTitle: "Formação Acadêmica",
  education: [
    {
      id: "ufla-bcr",
      degree: "Bacharelado em Ciência da Computação",
      institution: "Universidade Federal de Lavras (UFLA)",
      period: "2027",
    }
  ],
  technologiesTitle: "Principais Tecnologias",
  technologyGroups: [
    {
      id: "languages",
      category: "Linguagens",
      items: ["TypeScript", "Dart", "Rust", "C++", "Java"],
    },
    {
      id: "backend",
      category: "Back-end",
      items: ["Axum", "NestJS", "Spring", "Express"],
    },
    {
      id: "frontend",
      category: "Front-end & Mobile",
      items: ["React", "Next.js", "Flutter"],
    },
    {
      id: "data-devops",
      category: "Bancos de Dados & DevOps",
      items: [
        "PostgreSQL",
        "MongoDB",
        "Firebase",
        "AWS",
        "Docker",
      ],
    },
  ],
  projectsTitle: "Meus Projetos",
  projects: [
    {
      id: "f-fitness",
      title: "F Fitness",
      description:
        "Aplicativo multiplataforma para criação de fichas personalizadas, execução de treinos e acompanhamento mensal de evolução na academia.",
      technologies: ["Flutter", "Dart"],
      previewKind: "health",
      previewImage: "/projects/f-fitness.jpg",
      repositoryUrl: "https://github.com/ich-francisco/f-fitness",
    },
  ],
  contact: {
    title: "Vamos Construir Juntos",
    description:
      "Disponível para projetos freelance, consultoria técnica e oportunidades desafiadoras. Entre em contato pelo canal de sua preferência.",
    primaryCtaLabel: "Iniciar Conversa",
    primaryCtaHref: "https://wa.me/5531975098158",
    channels: [
      {
        kind: "github",
        label: "GitHub",
        href: "https://github.com/ich-francisco",
        external: true,
      },
      {
        kind: "linkedin",
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/francisco-oliveira-35aa85261/",
        external: true,
      },
      {
        kind: "whatsapp",
        label: "WhatsApp",
        href: "https://wa.me/5531975098158",
        external: true,
      },
      {
        kind: "email",
        label: "E-mail",
        href: "mailto:francisco.neto05@proton.me",
        external: false,
      },
    ],
    resume: {
      label: "Baixar Currículo",
      // Quando adicionar o PDF em public/curriculo-francisco-oliveira.pdf,
      // altere o valor abaixo para "/curriculo-francisco-oliveira.pdf".
      filePath: null,
      downloadFileName: "Curriculo-Francisco-Oliveira.pdf",
      unavailableHint: "Currículo em PDF será disponibilizado em breve.",
    },
  },
  footer: {
    copyrightOwner: "Francisco Oliveira",
    locationNotice: "Desenvolvido no Brasil. Todos os direitos reservados.",
    year: 2026,
  },
};

export const portfolioData: PortfolioData =
  assertValidPortfolioData(rawPortfolioData);
