import { skillCategories } from "@/data/skills";
import { SectionHeader } from "@/components/common/SectionHeader";
import { StaggerGroup, StaggerItem } from "@/components/motion/PageTransition";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function SkillsSection() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <StaggerGroup>
          <SectionHeader
            eyebrow="Technical Skills"
            title="Core stack and computer science foundations"
            description="Technologies, tools, and foundational engineering concepts I work with across projects and coursework."
            as="h1"
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {skillCategories.map((category) => (
              <StaggerItem key={category.id}>
                <Card spotlight className="flex h-full flex-col">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">{category.title}</CardTitle>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      {category.summary}
                    </p>
                  </CardHeader>
                  <CardContent className="mt-auto pt-2">
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill) => (
                        <Badge
                          key={skill}
                          variant="secondary"
                          className="px-2.5 py-1 text-xs font-medium"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </StaggerItem>
            ))}
          </div>
        </StaggerGroup>
      </div>
    </section>
  );
}
