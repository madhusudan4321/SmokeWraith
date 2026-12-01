import * as React from "react";
import { cn } from "@/lib/utils";

interface MagneticProps {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}

export function Magnetic({
  children,
  strength = 0.28,
  className,
}: MagneticProps) {
  return (
    <span
      data-magnetic={String(strength)}
      className={cn("inline-flex", className)}
    >
      {children}
    </span>
  );
}
