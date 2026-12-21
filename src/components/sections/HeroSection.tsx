import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Button } from "@/components/ui/button";
import { SocialLinksBar } from "@/components/common/SocialLinksBar";
import { StaggerGroup, StaggerItem } from "@/components/motion/PageTransition";
import { Magnetic } from "@/components/motion/Magnetic";
import { SmokeWraithVisual } from "@/components/sections/SmokeWraithVisual";

export function HeroSection() {
  return (
    <section className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <StaggerGroup className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-7 lg:col-span-7">
            <StaggerItem>
              <div className="inline-flex items-center gap-2.5 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-secondary-foreground">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="animate-status-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                </span>
                <span>{siteConfig.availability}</span>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="space-y-4">
                <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-[3.1rem] lg:leading-[1.12]">
                  Hi, I&apos;m{" "}
                  <span className="font-mono whitespace-nowrap">
                    <span className="text-bronze">&lt;</span>
                    <span>Madhusudan</span>
                    <span className="text-bronze">/&gt;</span>
                  </span>
                </h1>
                <p className="font-mono text-sm font-medium uppercase tracking-[0.18em] text-slate-300 sm:text-base">
                  Silent as Smoke. Invisible as Death
                </p>
                <p className="text-xl font-medium text-accent-blue sm:text-2xl">
                  {siteConfig.role}
                </p>
                <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                  I build scalable web applications, architect reliable frontend
                  and backend systems, solve complex programming problems, and
                  turn real-world requirements into clean, practical software.
                </p>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="flex flex-wrap items-center gap-3.5">
                <Magnetic>
                  <Button asChild size="lg">
                    <Link href="/projects">
                      View Projects
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </Button>
                </Magnetic>
                <Magnetic strength={0.22}>
                  <Button asChild variant="outline" size="lg">
                    <Link href="/contact">Contact Me</Link>
                  </Button>
                </Magnetic>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="pt-1">
                <SocialLinksBar links={siteConfig.socials} />
              </div>
            </StaggerItem>
          </div>

          <StaggerItem className="lg:col-span-5">
            <SmokeWraithVisual />
          </StaggerItem>
        </StaggerGroup>
      </div>
    </section>
  );
}
