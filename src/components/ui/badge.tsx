import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em]",
  {
    variants: {
      variant: {
        default: "border-pine-900/12 bg-sage-100 text-pine-800",
        copper: "border-copper-500/25 bg-copper-500/10 text-copper-600",
        dark: "border-white/15 bg-white/10 text-ivory-50",
        outline: "border-pine-900/15 bg-transparent text-pine-700",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

export type BadgeProps = React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants>;

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span
      data-slot="badge"
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  );
}

export { Badge, badgeVariants };
