"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Database,
  Globe,
  Layers,
  Radio,
  Wallet,
} from "lucide-react";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";
import { GitHubIcon } from "@/components/common/BrandIcons";
import { StaggerGroup, StaggerItem } from "@/components/motion/PageTransition";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = React.useState("All");

  const filteredProjects = React.useMemo(() => {
    if (selectedCategory === "All") return projects;
    return projects.filter((project) => project.category === selectedCategory);
  }, [selectedCategory]);

  const githubProfile =
    siteConfig.socials.find((s) => s.platform === "github")?.href ??
    "https://github.com/madhusudan4321";

  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <StaggerGroup>
          {/* Editorial Header echoing 0xna.is-a.dev */}
          <StaggerItem>
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-4">
                <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                  <h1 className="font-[family-name:var(--font-editorial)] text-2xl font-normal tracking-tight text-zinc-100 sm:text-3xl">
                    Selected Work.
                  </h1>
                  <span className="text-base font-normal text-zinc-500 sm:text-lg">
                    Built to Ship.
                  </span>
                </div>
                <div className="mx-4 hidden h-[1px] flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent sm:block" />
                <Link
                  href="/contact"
                  className="inline-flex shrink-0 items-center gap-1 text-xs text-zinc-400 transition-colors hover:text-zinc-200 sm:text-sm"
                >
                  <span>Let&apos;s Collaborate</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
              <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                Applications built across full-stack web development, real-time
                communication, and personal finance management. Click any tech
                pill on a card to expand it.
              </p>
            </div>
          </StaggerItem>

          {/* Interactive Filter & Live Project Metrics Strip */}
          <StaggerItem>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-surface/70 px-4 py-3">
              <div
                role="tablist"
                aria-label="Filter projects by category"
                className="flex flex-wrap items-center gap-2"
              >
                {categories.map((category) => {
                  const active = selectedCategory === category;
                  const count =
                    category === "All"
                      ? projects.length
                      : projects.filter((p) => p.category === category).length;

                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedCategory(category)}
                      className={cn(
                        "inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                        active
                          ? "bg-primary text-primary-foreground shadow-sm"
                          : "border border-border bg-background/60 text-muted-foreground hover:border-border-strong hover:text-foreground"
                      )}
                    >
                      <span>{category}</span>
                      <span
                        className={cn(
                          "rounded-full px-1.5 py-0.5 font-mono text-[10px]",
                          active
                            ? "bg-white/20 text-white"
                            : "bg-surface-elevated text-slate-400"
                        )}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5 font-mono">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  {projects.filter((p) => p.liveUrl).length} Live Deployments
                </span>
                <span className="hidden h-3 w-px bg-border sm:inline-block" />
                <span className="inline-flex items-center gap-1.5 font-mono">
                  <Globe className="h-3.5 w-3.5 text-accent-blue" />
                  {projects.filter((p) => p.githubUrl).length} Public Repos
                </span>
              </div>
            </div>
          </StaggerItem>

          {/* Featured Project Cards */}
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {filteredProjects.map((project) => (
              <StaggerItem key={project.slug}>
                <ProjectCard project={project} />
              </StaggerItem>
            ))}
          </div>

          {/* Project Architecture & Workflow Highlights */}
          <StaggerItem>
            <div className="mt-14 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent-blue">
                    Project Breakdown
                  </p>
                  <h2 className="mt-1 text-xl font-semibold tracking-tight text-foreground">
                    System architecture &amp; product workflows
                  </h2>
                </div>
                <Badge variant="outline" className="font-mono text-[11px]">
                  2 Featured Builds
                </Badge>
              </div>

              <div className="grid gap-6 lg:grid-cols-2">
                {/* SyncSphere Architecture Strip */}
                <Card spotlight className="flex flex-col justify-between">
                  <CardHeader className="space-y-2 pb-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 font-mono text-xs text-accent-blue">
                        <Radio className="h-3.5 w-3.5" aria-hidden="true" />
                        SyncSphere System Pipeline
                      </span>
                      <Link
                        href="/projects/syncsphere"
                        className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
                      >
                        Details
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    </div>
                    <CardTitle className="text-base">
                      Real-Time Messaging &amp; File Exchange Flow
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="grid gap-2.5 sm:grid-cols-3">
                      <div className="rounded-lg border border-border bg-background/60 p-3">
                        <div className="flex items-center gap-1.5 text-xs font-medium text-foreground">
                          <Layers className="h-3.5 w-3.5 text-accent-blue" />
                          Client Layer
                        </div>
                        <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                          Next.js &amp; React UI with live socket event sync.
                        </p>
                      </div>
                      <div className="rounded-lg border border-border bg-background/60 p-3">
                        <div className="flex items-center gap-1.5 text-xs font-medium text-foreground">
                          <Radio className="h-3.5 w-3.5 text-accent-blue" />
                          Realtime API
                        </div>
                        <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                          Node.js, Express.js REST routes &amp; Socket.IO rooms.
                        </p>
                      </div>
                      <div className="rounded-lg border border-border bg-background/60 p-3">
                        <div className="flex items-center gap-1.5 text-xs font-medium text-foreground">
                          <Database className="h-3.5 w-3.5 text-accent-blue" />
                          Persistence
                        </div>
                        <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                          MongoDB records for users, chats &amp; file metadata.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* ExpenseFlow Product Flow & GitHub Card */}
                <Card spotlight className="flex flex-col justify-between">
                  <CardHeader className="space-y-2 pb-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 font-mono text-xs text-accent-blue">
                        <Wallet className="h-3.5 w-3.5" aria-hidden="true" />
                        ExpenseFlow Product Scope
                      </span>
                      <Link
                        href="/projects/expenseflow"
                        className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
                      >
                        Details
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    </div>
                    <CardTitle className="text-base">
                      Focused Personal Finance &amp; Spending Clarity
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="grid gap-2.5 sm:grid-cols-3">
                      <div className="rounded-lg border border-border bg-background/60 p-3">
                        <p className="text-xs font-medium text-foreground">
                          Expense Entry
                        </p>
                        <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                          Streamlined day-to-day personal expense capture.
                        </p>
                      </div>
                      <div className="rounded-lg border border-border bg-background/60 p-3">
                        <p className="text-xs font-medium text-foreground">
                          Category Tracking
                        </p>
                        <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                          Structured records across spending categories.
                        </p>
                      </div>
                      <div className="rounded-lg border border-border bg-background/60 p-3">
                        <p className="text-xs font-medium text-foreground">
                          Clean Overview
                        </p>
                        <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                          Clutter-free interface deployed live on Vercel.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Bottom Open Source & Collaboration Strip */}
              <div className="flex flex-col items-start justify-between gap-4 rounded-xl border border-border bg-surface p-5 sm:flex-row sm:items-center">
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-foreground">
                    Want to explore more code or collaborate on a build?
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Browse repositories on GitHub or reach out to discuss a full-stack web project.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <Button asChild variant="outline" size="sm">
                    <a
                      href={githubProfile}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      GitHub Profile
                    </a>
                  </Button>
                  <Button asChild size="sm">
                    <Link href="/contact">
                      Start a Conversation
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </StaggerItem>
        </StaggerGroup>
      </div>
    </section>
  );
}
