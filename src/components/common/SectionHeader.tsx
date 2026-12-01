import { cn } from "@/lib/utils";
import { StaggerItem } from "@/components/motion/PageTransition";
import { SplitText } from "@/components/motion/SplitText";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  as?: "h1" | "h2";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  as = "h1",
  className,
}: SectionHeaderProps) {
  const HeadingTag = as;

  return (
    <div className={cn("max-w-2xl space-y-3", className)}>
      <StaggerItem>
        <div
          data-reveal="up"
          className="inline-flex items-center gap-3"
        >
          <span className="eyebrow-line" aria-hidden="true" />
          <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent-blue">
            {eyebrow}
          </p>
        </div>
        <HeadingTag className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          <SplitText text={title} />
        </HeadingTag>
      </StaggerItem>
      {description ? (
        <StaggerItem>
          <p className="text-base leading-relaxed text-muted-foreground">
            {description}
          </p>
        </StaggerItem>
      ) : null}
    </div>
  );
}
