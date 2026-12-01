import type { CSSProperties } from "react";
import { Award, Code2, Trophy } from "lucide-react";
import { achievements } from "@/data/achievements";
import { SectionHeader } from "@/components/common/SectionHeader";
import { CountUp } from "@/components/motion/CountUp";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const achievementIcons = [Code2, Trophy, Award];

function renderHighlight(highlight: string) {
  const numericMatch = /^(\d+)(\+?)$/.exec(highlight.trim());
  if (numericMatch) {
    return (
      <CountUp
        target={Number(numericMatch[1])}
        suffix={numericMatch[2]}
      />
    );
  }
  return highlight;
}

export function AchievementsSection() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Achievements"
          title="Verified milestones & competitive engineering"
          description="Highlights from algorithmic problem solving and software engineering hackathons."
          as="h2"
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {achievements.map((item, index) => {
            const Icon = achievementIcons[index % achievementIcons.length];
            return (
              <div
                key={item.id}
                data-reveal="up"
                style={{ "--reveal-delay": `${index * 0.08}s` } as CSSProperties}
              >
                <Card spotlight className="flex h-full flex-col">
                  <CardHeader className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface-elevated text-accent-blue">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <Badge variant="default">
                        {renderHighlight(item.highlight)}
                      </Badge>
                    </div>
                    <CardTitle className="text-base leading-snug">
                      {item.title}
                    </CardTitle>
                    <p className="font-mono text-xs text-muted-foreground">
                      {item.organization}
                    </p>
                  </CardHeader>
                  <CardContent className="mt-auto">
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </CardContent>
                </Card>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
