import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${siteConfig.name} for freelance web development, software engineering internships, or full-time engineering roles.`,
  openGraph: {
    title: `Contact | ${siteConfig.name}`,
    description: `Contact ${siteConfig.name} for freelance projects, internships, and software engineering opportunities.`,
    url: `${siteConfig.url}/contact`,
  },
};

export default function ContactPage() {
  return <ContactSection />;
}
