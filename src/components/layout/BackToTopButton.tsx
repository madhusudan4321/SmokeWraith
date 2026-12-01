"use client";

import { ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { triggerScrollToTop } from "@/components/motion/MotionEngine";

export function BackToTopButton() {
  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      onClick={triggerScrollToTop}
      aria-label="Back to top"
    >
      <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
      Back to top
    </Button>
  );
}
