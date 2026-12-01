import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { SkillsSection } from "@/components/sections/SkillsSection";

export const metadata: Metadata = {
  title: "Skills",
  description: `Programming languages, frontend and backend technologies, databases, tools, and core computer science skills of ${siteConfig.name}.`,
  openGraph: {
    title: `Skills | ${siteConfig.name}`,
    description: `Technical stack and computer science foundations of ${siteConfig.name}.`,
    url: `${siteConfig.url}/skills`,
  },
};

export default function SkillsPage() {
  return <SkillsSection />;
}
