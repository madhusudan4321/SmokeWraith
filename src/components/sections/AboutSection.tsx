import { BookOpen, Code, Database, Layers } from "lucide-react";
import { SectionHeader } from "@/components/common/SectionHeader";
import { StaggerGroup, StaggerItem } from "@/components/motion/PageTransition";

const pillars = [
  {
    icon: Layers,
    title: "Full-Stack Execution",
    description:
      "Designing cohesive interfaces in React and Next.js backed by well-structured Node.js, Express, or FastAPI services.",
  },
  {
    icon: Code,
    title: "Algorithms & Problem Solving",
    description:
      "Applying data structures and algorithmic reasoning to write predictable, efficient code across C, C++, Java, and TypeScript.",
  },
  {
    icon: Database,
    title: "Database Engineering",
    description:
      "Modeling relational and document schemas in PostgreSQL and MongoDB with attention to integrity and clean query paths.",
  },
  {
    icon: BookOpen,
    title: "Continuous Learning",
    description:
      "Strengthening core computer science fundamentals—DBMS, Operating Systems, and Computer Networks—alongside real projects.",
  },
];

export function AboutSection() {
  return (
    <section className="border-b border-border/80 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <StaggerGroup className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-6 lg:col-span-5">
            <SectionHeader
              eyebrow="About"
              title="Building practical software grounded in computer science fundamentals."
              as="h1"
            />
            <StaggerItem>
              <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
                <p>
                  I&apos;m{" "}
                  <span className="font-mono text-foreground">
                    <span className="text-bronze">&lt;</span>
                    Madhusudan
                    <span className="text-primary">.dev</span>
                    <span className="text-bronze">/&gt;</span>
                  </span>
                  , a Computer Science Engineering student and
                  software developer focused on full-stack web development and
                  scalable application engineering.
                </p>
                <p>
                  My work spans frontend interfaces, backend REST APIs, real-time
                  messaging workflows, and database-backed web systems. Alongside
                  building real-world applications, I actively sharpen my skills
                  in data structures, algorithms, and database management systems.
                </p>
              </div>
            </StaggerItem>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <StaggerItem key={pillar.title}>
                  <div
                    data-spotlight=""
                    className="h-full rounded-xl border border-border bg-surface p-5"
                  >
                    <div className="mb-3.5 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface-elevated text-accent-blue">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <h2 className="text-base font-semibold text-foreground">
                      {pillar.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {pillar.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </div>
        </StaggerGroup>
      </div>
    </section>
  );
}
