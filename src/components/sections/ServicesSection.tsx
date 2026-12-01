import { Database, Layers, Layout, Server } from "lucide-react";
import { services } from "@/data/services";
import type { Service } from "@/types/portfolio";
import { SectionHeader } from "@/components/common/SectionHeader";
import { StaggerGroup, StaggerItem } from "@/components/motion/PageTransition";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const iconMap: Record<Service["iconName"], typeof Layers> = {
  layers: Layers,
  layout: Layout,
  server: Server,
  database: Database,
};

export function ServicesSection() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <StaggerGroup>
          <SectionHeader
            eyebrow="Services"
            title="How I can help your team or project"
            description="Practical engineering support for startups, freelance clients, and teams building modern web software."
            as="h1"
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {services.map((service) => {
              const Icon = iconMap[service.iconName];
              return (
                <StaggerItem key={service.id}>
                  <Card spotlight className="flex h-full flex-col">
                    <CardHeader className="space-y-3">
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface-elevated text-accent-blue">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <CardTitle>{service.title}</CardTitle>
                      <CardDescription>{service.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="mt-auto pt-2">
                      <ul className="space-y-2 border-t border-border/70 pt-4 text-sm text-secondary-foreground">
                        {service.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </StaggerItem>
              );
            })}
          </div>
        </StaggerGroup>
      </div>
    </section>
  );
}
