export interface NavItem {
  label: string;
  href: string;
  sectionId: string;
}

export interface SocialLink {
  label: string;
  href: string | null;
  handle: string;
  platform: "github" | "linkedin" | "email";
}

export interface SiteConfig {
  name: string;
  role: string;
  tagline: string;
  description: string;
  url: string;
  email: string | null;
  location: string;
  availability: string;
  socials: SocialLink[];
  navItems: NavItem[];
}

export interface SkillCategory {
  id: string;
  title: string;
  summary: string;
  skills: string[];
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface Project {
  slug: string;
  title: string;
  shortDescription: string;
  category: string;
  status: string;
  techStack: string[];
  techPendingNote?: string;
  thumbnail: string;
  thumbnailAlt: string;
  githubUrl: string | null;
  liveUrl: string | null;
  overview: string;
  problemStatement: string;
  proposedSolution: string;
  keyFeatures: string[];
  architectureOverview: string[];
  screenshots: ProjectScreenshot[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  deliverables: string[];
  iconName: "layers" | "layout" | "server" | "database";
}

export interface Achievement {
  id: string;
  title: string;
  organization: string;
  category: string;
  description: string;
  highlight: string;
}
