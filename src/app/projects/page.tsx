import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { ProjectsSection } from "@/components/sections/ProjectsSection";

export const metadata: Metadata = {
  title: "Projects",
  description: `Featured software engineering projects by ${siteConfig.name}, including SyncSphere, 3D ULPIN Vertical Property Mapping System, and ExpenseFlow.`,
  openGraph: {
    title: `Projects | ${siteConfig.name}`,
    description: `Featured full-stack and geospatial software engineering projects by ${siteConfig.name}.`,
    url: `${siteConfig.url}/projects`,
  },
};

export default function ProjectsPage() {
  return <ProjectsSection />;
}
