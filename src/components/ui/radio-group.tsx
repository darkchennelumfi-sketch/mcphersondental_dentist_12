"use client";

import * as React from "react";
import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";
import { Check } from "lucide-react";

import { cn } from "@/lib/utils";

function RadioGroup({
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Root>) {
  return (
    <RadioGroupPrimitive.Root
      data-slot="radio-group"
      className={cn("grid gap-3", className)}
      {...props}
    />
  );
}

function RadioGroupItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Item> & {
  children?: React.ReactNode;
}) {
  return (
    <RadioGroupPrimitive.Item
      data-slot="radio-group-item"
      className={cn(
        "group flex w-full items-center gap-3 rounded-2xl border border-pine-900/15 bg-white/70 px-4 py-4 text-left text-[15px] font-medium text-ink-900 transition-colors hover:border-pine-900/30 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-500 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory-50 data-[state=checked]:border-pine-800 data-[state=checked]:bg-pine-900/[0.04]",
        className,
      )}
      {...props}
    >
      <span className="flex size-6 shrink-0 items-center justify-center rounded-full border border-pine-900/25 bg-white text-transparent transition-colors group-data-[state=checked]:border-pine-900 group-data-[state=checked]:bg-pine-900 group-data-[state=checked]:text-ivory-50">
        <Check className="size-3.5" strokeWidth={3} />
      </span>
      <span>{children}</span>
    </RadioGroupPrimitive.Item>
  );
}

export { RadioGroup, RadioGroupItem };
