import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-primary-foreground",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground",
        destructive:
          "border-transparent bg-destructive text-destructive-foreground",
        outline: "text-foreground",
        success: "border-transparent bg-foreground text-background",
        warning: "border-transparent bg-muted text-muted-foreground",
        info: "border-transparent bg-secondary text-secondary-foreground",
        violet: "border border-border bg-background text-foreground",
        active: "border-transparent bg-[#059669]/15 text-[#059669]",
        expired: "border-transparent bg-[#d97706]/15 text-[#d97706]",
        cancelled: "border-transparent bg-[#e11d48]/15 text-[#e11d48]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

// eslint-disable-next-line react-refresh/only-export-components -- shared variant styles for UI primitives
export { Badge, badgeVariants };
