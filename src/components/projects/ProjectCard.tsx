import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import type { Project } from "@/types/portfolio";
import { GitHubIcon } from "@/components/common/BrandIcons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Card
      spotlight
      data-cursor="view"
      data-cursor-label="View"
      className="group flex h-full flex-col overflow-hidden"
    >
      <div className="relative aspect-16/9 w-full overflow-hidden border-b border-border bg-background">
        <Image
          src={project.thumbnail}
          alt={project.thumbnailAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </div>

      <CardHeader className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-blue">
            {project.category}
          </span>
          <Badge variant="outline" className="text-[11px]">
            {project.status}
          </Badge>
        </div>
        <CardTitle className="text-lg leading-snug">{project.title}</CardTitle>
        <CardDescription>{project.shortDescription}</CardDescription>
      </CardHeader>

      <CardContent className="flex-1">
        {project.techStack.length > 0 ? (
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <Badge key={tech} variant="secondary">
                {tech}
              </Badge>
            ))}
          </div>
        ) : (
          <p className="rounded-lg border border-dashed border-border bg-background/50 px-3 py-2 text-xs text-muted-foreground">
            {project.techPendingNote ??
              "Technology stack details will be added once finalized."}
          </p>
        )}
      </CardContent>

      <CardFooter className="flex flex-wrap items-center gap-2 border-t border-border/70 pt-4">
        <Button asChild size="sm" className="flex-1 sm:flex-none">
          <Link href={`/projects/${project.slug}`}>
            View Details
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </Button>

        {project.githubUrl ? (
          <Button asChild variant="outline" size="sm">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              GitHub
            </a>
          </Button>
        ) : (
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled
            title="Repository link not yet configured"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
            GitHub
          </Button>
        )}

        {project.liveUrl ? (
          <Button asChild variant="secondary" size="sm">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              Live Demo
            </a>
          </Button>
        ) : null}
      </CardFooter>
    </Card>
  );
}
