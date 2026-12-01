import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { ServicesSection } from "@/components/sections/ServicesSection";

export const metadata: Metadata = {
  title: "Services",
  description: `Full-stack web development, frontend engineering, backend REST API development, and database design services offered by ${siteConfig.name}.`,
  openGraph: {
    title: `Services | ${siteConfig.name}`,
    description: `Software development and web engineering services offered by ${siteConfig.name}.`,
    url: `${siteConfig.url}/services`,
  },
};

export default function ServicesPage() {
  return <ServicesSection />;
}
