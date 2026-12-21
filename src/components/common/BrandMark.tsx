import { cn } from "@/lib/utils";

interface BrandMarkProps {
  className?: string;
  textClassName?: string;
}

export function BrandMark({ className, textClassName }: BrandMarkProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center font-mono text-base font-semibold tracking-tight select-none",
        className,
        textClassName
      )}
    >
      <span className="text-bronze">&lt;</span>
      <span className="text-foreground">Madhusudan</span>
      <span className="text-primary">.dev</span>
      <span className="text-bronze">/&gt;</span>
    </span>
  );
}
