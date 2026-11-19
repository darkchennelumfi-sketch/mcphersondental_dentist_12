import * as React from "react";

import { cn } from "@/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "flex h-12 w-full rounded-2xl border border-pine-900/15 bg-white/80 px-4 text-[15px] text-ink-900 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] transition-colors placeholder:text-ink-500/60 focus-visible:border-copper-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-500/30 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-red-600 aria-invalid:ring-red-600/15",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
