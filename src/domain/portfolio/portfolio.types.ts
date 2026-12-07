export type SectionId = "inicio" | "sobre" | "projetos" | "contato";

export interface NavItem {
  readonly id: SectionId;
  readonly label: string;
}

export interface ProfileData {
  readonly monogram: string;
  readonly name: string;
  readonly role: string;
  readonly tagline: string;
  readonly highlightStack: readonly string[];
  readonly primaryCtaLabel: string;
  readonly primaryCtaHref: string;
  readonly bioTitle: string;
  readonly bio: string;
}

export interface EducationItem {
  readonly id: string;
  readonly degree: string;
  readonly institution: string;
  readonly period: string;
}

export interface TechnologyGroup {
  readonly id: string;
  readonly category: string;
  readonly items: readonly string[];
}

export type ProjectPreviewKind =
  | "analytics"
  | "commerce"
  | "collab"
  | "cli"
  | "tracker"
  | "health";

export interface ProjectLink {
  readonly label: string;
  readonly href: string;
}

export interface ProjectItem {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly technologies: readonly string[];
  readonly previewKind: ProjectPreviewKind;
  readonly previewImage?: string;
  readonly repositoryUrl: string;
  readonly secondaryLink?: ProjectLink;
}

export type ContactChannelKind = "github" | "linkedin" | "email" | "whatsapp";

export interface ContactChannel {
  readonly kind: ContactChannelKind;
  readonly label: string;
  readonly href: string;
  readonly external: boolean;
}

export interface ResumeConfig {
  readonly label: string;
  readonly filePath: string | null;
  readonly downloadFileName: string;
  readonly unavailableHint: string;
}

export interface ContactData {
  readonly title: string;
  readonly description: string;
  readonly primaryCtaLabel: string;
  readonly primaryCtaHref: string;
  readonly channels: readonly ContactChannel[];
  readonly resume: ResumeConfig;
}

export interface FooterData {
  readonly copyrightOwner: string;
  readonly locationNotice: string;
  readonly year: number;
}

export interface PortfolioData {
  readonly navigation: readonly NavItem[];
  readonly profile: ProfileData;
  readonly educationTitle: string;
  readonly education: readonly EducationItem[];
  readonly technologiesTitle: string;
  readonly technologyGroups: readonly TechnologyGroup[];
  readonly projectsTitle: string;
  readonly projects: readonly ProjectItem[];
  readonly contact: ContactData;
  readonly footer: FooterData;
}
