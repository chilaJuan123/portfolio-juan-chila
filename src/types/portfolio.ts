export type Locale = "es" | "en";

export interface ProjectArchitecture {
  overview: string;
  securityControls: string[];
  dataFlow: string[];
  deployment: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  status: "En Producción" | "En Desarrollo" | "Investigación Activa" | "Production" | "In Development" | "Active Research";
  summary: string;
  problem: string;
  solution: string;
  impact: string;
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
  architecture: ProjectArchitecture;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  location: string;
  highlights: string[];
}

export interface CertificationItem {
  year: string;
  title: string;
  issuer: string;
  status: "Certificado" | "En Progreso" | "Certified" | "In Progress";
}

export interface SkillCategory {
  title: string;
  items: string[];
}

export interface PortfolioContent {
  nav: {
    projects: string;
    experience: string;
    skills: string;
    certifications: string;
    contact: string;
    downloadCv: string;
  };
  hero: {
    badge: string;
    name: string;
    role: string;
    bioParagraph1: string;
    bioParagraph2: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  projectsSection: {
    title: string;
    subtitle: string;
    viewArchitectureBtn: string;
    viewRepoBtn: string;
    viewLiveBtn: string;
    modalLabels: {
      overview: string;
      security: string;
      dataFlow: string;
      deployment: string;
      close: string;
    };
    items: ProjectItem[];
  };
  experienceSection: {
    title: string;
    subtitle: string;
    items: ExperienceItem[];
  };
  skillsSection: {
    title: string;
    subtitle: string;
    categories: SkillCategory[];
  };
  certificationsSection: {
    title: string;
    educationTitle: string;
    education: {
      degree: string;
      institution: string;
      period: string;
      status: string;
    }[];
    items: CertificationItem[];
  };
  contactSection: {
    title: string;
    subtitle: string;
    nameLabel: string;
    emailLabel: string;
    messageLabel: string;
    submitBtn: string;
    sendingBtn: string;
    successMessage: string;
    errorMessage: string;
  };
  social: {
    github: string;
    linkedin: string;
    email: string;
    cvPath: string;
  };
}