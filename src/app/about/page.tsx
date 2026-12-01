import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { AboutSection } from "@/components/sections/AboutSection";
import { AchievementsSection } from "@/components/sections/AchievementsSection";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${siteConfig.name} — Computer Science Engineering background, full-stack development focus, and verified engineering achievements.`,
  openGraph: {
    title: `About | ${siteConfig.name}`,
    description: `Computer Science Engineering background, full-stack development focus, and verified milestones of ${siteConfig.name}.`,
    url: `${siteConfig.url}/about`,
  },
};

export default function AboutPage() {
  return (
    <>
      <AboutSection />
      <AchievementsSection />
    </>
  );
}
