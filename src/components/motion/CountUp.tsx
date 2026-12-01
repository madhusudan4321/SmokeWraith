import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

interface CountUpProps {
  target: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

export function CountUp({
  target,
  prefix = "",
  suffix = "",
  className,
}: CountUpProps) {
  return (
    <span
      data-reveal="up"
      className={cn("inline-block", className)}
    >
      <span
        data-counter
        data-prefix={prefix}
        data-suffix={suffix}
        style={{ "--target": target } as CSSProperties}
      >
        <span className="sr-only">
          {prefix}
          {target}
          {suffix}
        </span>
      </span>
    </span>
  );
}
