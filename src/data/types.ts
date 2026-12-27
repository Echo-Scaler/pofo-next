export type Language = 'ja' | 'en';

export type ProjectCategory = 'all' | 'ecommerce-cms' | 'saas-pos' | 'api-knowledge';

export interface HeroMetric {
  value: string;
  label: string;
}

export interface ProfileFact {
  label: string;
  value: string;
}

export interface StrengthPillar {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  highlights: string[];
  tags: string[];
  featured?: boolean;
}

export interface ExperienceInitiative {
  title: string;
  description: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  teamInfo: string;
  period: string;
  isCurrent?: boolean;
  projectTitle: string;
  summary: string;
  phases: string[];
  responsibilities: string[];
  initiatives: ExperienceInitiative[];
  environment: {
    os: string[];
    stack: string[];
    db: string[];
    infra: string[];
  };
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  location: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  badge: string;
  description: string;
  highlights: string[];
  techStack: string[];
  liveUrl?: string;
  repoUrl?: string;
  isPrivateRepo?: boolean;
  imageSrc?: string;
  accentTone: 'blue' | 'emerald' | 'amber' | 'indigo' | 'teal' | 'slate';
}

export interface SkillRow {
  name: string;
  experience: string;
  proficiencyNote: string;
}

export interface SkillCategory {
  id: string;
  category: string;
  items: SkillRow[];
}

export interface CertificationItem {
  date: string;
  name: string;
  issuer: string;
  badge: string;
}

export interface BlogArticle {
  id: string;
  title: string;
  description: string;
  date: string;
  url: string;
  imageSrc: string;
  tags: string[];
}

export interface SelfPrBlock {
  title: string;
  body: string;
}

export interface CvDocument {
  documentTitle: string;
  asOfDate: string;
  fullName: string;
  nameReading?: string;
  roleHeadline: string;
  location: string;
  email: string;
  website: string;
  github: string;
  executiveSummary: string[];
  coreCompetencies: {
    area: string;
    detail: string;
  }[];
  selfPr: SelfPrBlock[];
  closingNote?: string;
}

export interface PortfolioContent {
  locale: Language;
  meta: {
    title: string;
    description: string;
  };
  nav: {
    about: string;
    strengths: string;
    experience: string;
    projects: string;
    skills: string;
    contact: string;
    webCv: string;
    downloadPdf: string;
    skipToContent: string;
    themeToggleLabel: string;
    languageToggleLabel: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    statusBadge: string;
    greeting: string;
    name: string;
    subName: string;
    headline: string;
    leadParagraphs: string[];
    primaryCta: string;
    secondaryCta: string;
    projectsCta: string;
    metrics: HeroMetric[];
    factsTitle: string;
    facts: ProfileFact[];
  };
  strengthsSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    pillars: StrengthPillar[];
  };
  experienceSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    currentBadge: string;
    phasesLabel: string;
    responsibilitiesLabel: string;
    initiativesLabel: string;
    environmentLabel: string;
    envLabels: {
      os: string;
      stack: string;
      db: string;
      infra: string;
    };
    items: ExperienceItem[];
    educationTitle: string;
    educationSubtitle: string;
    education: EducationItem[];
  };
  projectsSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filterLabels: Record<ProjectCategory, string>;
    liveDemoLabel: string;
    sourceCodeLabel: string;
    privateRepoLabel: string;
    architectureHighlightsLabel: string;
    emptyStateTitle: string;
    emptyStateAction: string;
    items: ProjectItem[];
  };
  skillsSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    tableHeaders: {
      technology: string;
      experience: string;
      capability: string;
    };
    categories: SkillCategory[];
    certificationsTitle: string;
    certificationsSubtitle: string;
    certifications: CertificationItem[];
  };
  writingSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    readArticleLabel: string;
    viewAllMediumLabel: string;
    mediumProfileUrl: string;
    articles: BlogArticle[];
  };
  contactSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    directReachTitle: string;
    emailLabel: string;
    email: string;
    copyEmailLabel: string;
    copiedEmailLabel: string;
    locationLabel: string;
    locationValue: string;
    availabilityLabel: string;
    availabilityValue: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      submitLabel: string;
      submittingLabel: string;
      successMessage: string;
      errorFallbackMessage: string;
      validationError: string;
    };
  };
  footer: {
    tagline: string;
    copyright: string;
    backToTop: string;
  };
  cvPage: {
    backToPortfolio: string;
    printButton: string;
    downloadOriginalPdf: string;
    switchLangHint: string;
    sections: {
      summary: string;
      competencies: string;
      technicalSkills: string;
      workHistory: string;
      education: string;
      certifications: string;
      selfPr: string;
    };
    doc: CvDocument;
  };
}
