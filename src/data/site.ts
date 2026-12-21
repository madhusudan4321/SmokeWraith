import type { SiteConfig } from "@/types/portfolio";

const envGithub =
  process.env.NEXT_PUBLIC_GITHUB_URL?.trim() ||
  "https://github.com/madhusudan4321";
const envLinkedin =
  process.env.NEXT_PUBLIC_LINKEDIN_URL?.trim() ||
  "https://www.linkedin.com/in/madhusudan2792/";
const envEmail =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "smokewraithh@gmail.com";
const envSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://smokewraith.dev";

export const siteConfig: SiteConfig = {
  name: "<Madhusudan.dev/>",
  role: "Full-Stack Developer & Software Engineer",
  tagline: "Full-Stack Developer | Software Engineer | Problem Solver",
  description:
    "Personal developer portfolio of <Madhusudan.dev/> — Computer Science Engineering student and Full-Stack Developer building scalable web applications, REST APIs, and database-backed software systems.",
  url: envSiteUrl,
  email: envEmail,
  location: "India",
  availability: "Open to internships, software engineering roles, and freelance projects",
  socials: [
    {
      label: "GitHub",
      href: envGithub,
      handle: envGithub ? envGithub.replace(/^https?:\/\//, "") : "Set NEXT_PUBLIC_GITHUB_URL",
      platform: "github",
    },
    {
      label: "LinkedIn",
      href: envLinkedin,
      handle: envLinkedin ? envLinkedin.replace(/^https?:\/\//, "") : "Set NEXT_PUBLIC_LINKEDIN_URL",
      platform: "linkedin",
    },
    {
      label: "Email",
      href: envEmail ? `mailto:${envEmail}` : null,
      handle: envEmail ?? "Set NEXT_PUBLIC_CONTACT_EMAIL",
      platform: "email",
    },
  ],
  navItems: [
    { label: "Home", href: "/", sectionId: "home" },
    { label: "About", href: "/about", sectionId: "about" },
    { label: "Skills", href: "/skills", sectionId: "skills" },
    { label: "Projects", href: "/projects", sectionId: "projects" },
    { label: "Services", href: "/services", sectionId: "services" },
    { label: "Contact", href: "/contact", sectionId: "contact" },
  ],
};
