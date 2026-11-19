import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-full text-sm font-semibold tracking-[0.01em] transition-[background-color,color,box-shadow,transform,border-color] duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-500 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory-50 disabled:pointer-events-none disabled:opacity-50 active:translate-y-px [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-pine-900 text-ivory-50 shadow-[0_10px_30px_-12px_rgba(7,35,29,0.55)] hover:bg-pine-800 hover:shadow-[0_16px_36px_-14px_rgba(7,35,29,0.6)]",
        copper:
          "bg-copper-500 text-white shadow-[0_10px_30px_-12px_rgba(184,107,67,0.65)] hover:bg-copper-600",
        outline:
          "border border-pine-900/20 bg-transparent text-pine-900 hover:border-pine-900/40 hover:bg-pine-900/[0.04]",
        soft: "bg-sage-100 text-pine-900 hover:bg-sage-300/60",
        ghost: "text-pine-900 hover:bg-pine-900/[0.06]",
        link: "rounded-none p-0 text-copper-600 underline-offset-4 hover:underline",
      },
      size: {
        default: "h-11 px-6",
        sm: "h-9 px-4 text-[13px]",
        lg: "h-13 px-7 text-[15px]",
        icon: "size-11 p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  };

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { Button, buttonVariants };
