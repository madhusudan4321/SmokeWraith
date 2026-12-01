import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Layers,
} from "lucide-react";
import type { Project } from "@/types/portfolio";
import { GitHubIcon } from "@/components/common/BrandIcons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { SplitText } from "@/components/motion/SplitText";
import { Magnetic } from "@/components/motion/Magnetic";

interface ProjectDetailViewProps {
  project: Project;
}

export function ProjectDetailView({ project }: ProjectDetailViewProps) {
  return (
    <article className="py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Button asChild variant="ghost" size="sm" className="-ml-3">
            <Link href="/projects">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Projects
            </Link>
          </Button>
        </div>

        <header className="space-y-5">
          <div className="flex flex-wrap items-center gap-2.5">
            <Badge variant="default">{project.category}</Badge>
            <Badge variant="outline">{project.status}</Badge>
          </div>

          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            <SplitText text={project.title} />
          </h1>

          <p className="max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {project.shortDescription}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            {project.githubUrl ? (
              <Magnetic strength={0.22}>
                <Button asChild>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    View on GitHub
                  </a>
                </Button>
              </Magnetic>
            ) : (
              <Button
                type="button"
                variant="outline"
                disabled
                title="Repository URL not yet configured"
              >
                <GitHubIcon className="h-4 w-4" />
                GitHub Link Pending
              </Button>
            )}

            {project.liveUrl ? (
              <Magnetic strength={0.22}>
                <Button asChild variant="secondary">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    Live Demo
                  </a>
                </Button>
              </Magnetic>
            ) : null}
          </div>
        </header>

        <Separator className="my-10" />

        <div className="space-y-10">
          <section aria-labelledby="overview-heading" className="space-y-3">
            <h2
              id="overview-heading"
              className="text-xl font-semibold tracking-tight text-foreground"
            >
              Overview
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              {project.overview}
            </p>
          </section>

          <div data-reveal="up" className="grid gap-6 md:grid-cols-2">
            <Card spotlight>
              <CardHeader>
                <CardTitle className="text-base">Problem Statement</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {project.problemStatement}
                </p>
              </CardContent>
            </Card>

            <Card spotlight>
              <CardHeader>
                <CardTitle className="text-base">Proposed Solution</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {project.proposedSolution}
                </p>
              </CardContent>
            </Card>
          </div>

          <div data-reveal="up" className="grid gap-6 md:grid-cols-2">
            <Card spotlight>
              <CardHeader className="flex flex-row items-center gap-2.5 space-y-0">
                <CheckCircle2
                  className="h-4 w-4 text-accent-blue"
                  aria-hidden="true"
                />
                <CardTitle className="text-base">Key Features</CardTitle>
              </CardHeader>
              <CardContent>
                {project.keyFeatures.length > 0 ? (
                  <ul className="space-y-2.5 text-sm text-muted-foreground">
                    {project.keyFeatures.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    Implemented features will be documented here once project
                    specifications are provided.
                  </p>
                )}
              </CardContent>
            </Card>

            <Card spotlight>
              <CardHeader className="flex flex-row items-center gap-2.5 space-y-0">
                <Cpu className="h-4 w-4 text-accent-blue" aria-hidden="true" />
                <CardTitle className="text-base">Technology Stack</CardTitle>
              </CardHeader>
              <CardContent>
                {project.techStack.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <Badge key={tech} variant="secondary" className="px-3 py-1">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    {project.techPendingNote ??
                      "Technology stack will be listed once confirmed."}
                  </p>
                )}
              </CardContent>
            </Card>
          </div>

          <section aria-labelledby="architecture-heading" className="space-y-4">
            <div className="flex items-center gap-2.5">
              <Layers
                className="h-5 w-5 text-accent-blue"
                aria-hidden="true"
              />
              <h2
                id="architecture-heading"
                className="text-xl font-semibold tracking-tight text-foreground"
              >
                Architecture Overview
              </h2>
            </div>

            {project.architectureOverview.length > 0 ? (
              <div className="grid gap-3">
                {project.architectureOverview.map((layer) => (
                  <div
                    key={layer}
                    className="rounded-xl border border-border bg-surface p-4 text-sm leading-relaxed text-muted-foreground"
                  >
                    {layer}
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-border bg-surface/50 p-5 text-sm text-muted-foreground">
                Architecture breakdown will be published alongside the finalized
                implementation details.
              </div>
            )}
          </section>

          <section aria-labelledby="screenshots-heading" className="space-y-4">
            <h2
              id="screenshots-heading"
              className="text-xl font-semibold tracking-tight text-foreground"
            >
              Screenshots &amp; Visual Preview
            </h2>

            <div className="grid gap-6">
              {project.screenshots.map((shot) => (
                <figure
                  key={shot.src}
                  data-reveal="clip"
                  className="overflow-hidden rounded-xl border border-border bg-surface"
                >
                  <div className="relative aspect-16/9 w-full bg-background">
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 960px"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="border-t border-border px-4 py-3 text-xs text-muted-foreground">
                    {shot.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        </div>
      </div>
    </article>
  );
}
