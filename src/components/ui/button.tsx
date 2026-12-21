import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "bg-gradient-to-b from-[#DFB470] to-[#C2924C] text-[#0B0C0E] border border-[#D6A65D]/40 shadow-[0_6px_18px_-10px_rgba(214,166,93,0.45)] hover:from-[#E5BC7D] hover:to-[#CD9E58] hover:shadow-[0_8px_22px_-8px_rgba(214,166,93,0.55)]",
        secondary:
          "bg-secondary text-secondary-foreground border border-border hover:bg-[#22262B] hover:border-border-strong",
        outline:
          "border border-border bg-surface/75 text-foreground hover:bg-surface-elevated hover:border-border-strong",
        ghost:
          "text-muted-foreground hover:bg-surface-elevated hover:text-foreground",
        link: "text-primary underline-offset-4 hover:text-[#E5BC7D] hover:underline",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3 text-xs",
        lg: "h-11 rounded-lg px-6 text-sm",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
