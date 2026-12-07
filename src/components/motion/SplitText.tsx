import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

interface SplitTextProps {
  text: string;
  className?: string;
  delaySeconds?: number;
  immediate?: boolean;
}

export function SplitText({
  text,
  className,
  delaySeconds = 0,
  immediate = false,
}: SplitTextProps) {
  const words = text.trim().split(/\s+/);
  const style = delaySeconds
    ? ({ "--reveal-delay": `${delaySeconds}s` } as CSSProperties)
    : undefined;

  return (
    <span
      data-reveal="split"
      data-visible={immediate ? "true" : undefined}
      style={style}
      className={cn("inline-block", className)}
    >
      {words.map((word, index) => (
        <span key={`${word}-${index}`} data-split-word>
          <span
            data-split-inner
            style={{ "--i": Math.min(index, 8) } as CSSProperties}
          >
            {word}
            {index < words.length - 1 ? "\u00A0" : ""}
          </span>
        </span>
      ))}
    </span>
  );
}
