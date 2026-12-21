"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight, Globe } from "lucide-react";
import type { Project } from "@/types/portfolio";
import { cn } from "@/lib/utils";
import { GitHubIcon } from "@/components/common/BrandIcons";
import { ProjectPreview } from "@/components/projects/ProjectPreview";
import { TechStackIcon } from "@/components/projects/TechStackIcons";

interface ProjectCardProps {
  project: Project;
}

const tactilePillSurface =
  "bg-gradient-to-b from-[#23272C] via-[#1B1E22] to-[#141619] border border-[#292C30] shadow-[0_1.5px_4px_rgba(0,0,0,0.5),inset_0_1px_0.5px_rgba(242,240,235,0.12)]";

const tactileInteractiveSurface =
  "bg-gradient-to-b from-[#23272C] via-[#1B1E22] to-[#141619] hover:from-[#2B2620] hover:via-[#1F1C18] hover:to-[#161513] border border-[#292C30] hover:border-[#D6A65D]/40 shadow-[0_1.5px_4px_rgba(0,0,0,0.5),inset_0_1px_0.5px_rgba(242,240,235,0.12)]";

export function ProjectCard({ project }: ProjectCardProps) {
  const [expandedTech, setExpandedTech] = React.useState<string | null>(null);

  const isLive = Boolean(project.liveUrl);
  const statusText = isLive ? "live" : project.status.toLowerCase();

  return (
    <article
      data-cursor="view"
      data-cursor-label="View"
      className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-xl border border-[#292C30] bg-[#141619] shadow-[0_3px_14px_rgba(0,0,0,0.4)] transition-all duration-300 hover:border-[#D6A65D]/35"
    >
      {/* Top 16:10 edge-to-edge preview */}
      <Link
        href={`/projects/${project.slug}`}
        className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B0C0E]"
        aria-label={`Inspect ${project.title} project details`}
      >
        <ProjectPreview
          project={project}
          className="transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </Link>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between gap-3 p-3.5 sm:p-4">
        {/* Top Group: Title + Status Pill, Category Metadata, Description */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-[family-name:var(--font-editorial)] text-base font-normal tracking-tight text-zinc-100 sm:text-lg">
              <Link
                href={`/projects/${project.slug}`}
                className="transition-colors hover:text-white"
              >
                {project.title}
              </Link>
            </h3>

            <span
              className={cn(
                "inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-medium text-zinc-300 sm:text-[11px]",
                tactilePillSurface
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "h-1.5 w-1.5 rounded-full",
                  isLive
                    ? "bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.85)]"
                    : "bg-amber-400 shadow-[0_0_6px_rgba(251,191,36,0.8)]"
                )}
              />
              <span>{statusText}</span>
            </span>
          </div>

          <div className="text-[11px] font-normal text-zinc-500">
            {project.category}
          </div>

          <p className="text-[13px] leading-relaxed text-zinc-400 sm:text-sm">
            {project.shortDescription}
          </p>
        </div>

        {/* Bottom Group: Overlapping Interactive Tech Stack Pills + Action Buttons */}
        <div className="space-y-3 pt-1">
          {project.techStack.length > 0 ? (
            <div className="flex flex-wrap items-center -space-x-1.5">
              {project.techStack.map((tech) => {
                const isExpanded = expandedTech === tech;
                return (
                  <button
                    key={tech}
                    type="button"
                    aria-expanded={isExpanded}
                    title={`${tech} (click to ${isExpanded ? "collapse" : "expand"})`}
                    onClick={() =>
                      setExpandedTech((curr) => (curr === tech ? null : tech))
                    }
                    className={cn(
                      "relative z-0 flex h-6 shrink-0 cursor-pointer select-none items-center rounded-full px-1.5 transition-all duration-200 ease-out hover:z-20 sm:h-7",
                      isExpanded && "z-20",
                      tactileInteractiveSurface
                    )}
                  >
                    <span className="flex h-3.5 w-3.5 shrink-0 items-center justify-center sm:h-4 sm:w-4">
                      <TechStackIcon name={tech} className="h-3.5 w-3.5" />
                    </span>
                    <span
                      className={cn(
                        "overflow-hidden whitespace-nowrap text-[11px] font-medium text-zinc-200 transition-all duration-200 ease-out sm:text-xs",
                        isExpanded
                          ? "ml-1.5 max-w-[120px] pr-1 opacity-100"
                          : "ml-0 max-w-0 opacity-0"
                      )}
                    >
                      {tech}
                    </span>
                  </button>
                );
              })}
            </div>
          ) : (
            <p className="text-[11px] text-zinc-500">
              {project.techPendingNote ??
                "Explore the live application and GitHub repository for details."}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-2 pt-0.5">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-medium text-zinc-200 transition-colors sm:text-xs",
                  tactileInteractiveSurface
                )}
              >
                <Globe className="h-3 w-3 text-zinc-400" aria-hidden="true" />
                <span>Website</span>
              </a>
            ) : null}

            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-medium text-zinc-200 transition-colors sm:text-xs",
                  tactileInteractiveSurface
                )}
              >
                <GitHubIcon className="h-3 w-3 text-zinc-400" />
                <span>GitHub</span>
              </a>
            ) : null}

            <Link
              href={`/projects/${project.slug}`}
              className={cn(
                "inline-flex cursor-pointer items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-medium text-zinc-200 transition-colors sm:text-xs",
                tactileInteractiveSurface
              )}
            >
              <span>Details</span>
              <ArrowUpRight
                className="h-3 w-3 text-zinc-400"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
