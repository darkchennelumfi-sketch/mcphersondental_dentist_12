import * as React from "react";

import { cn } from "@/lib/utils";

function Textarea({
  className,
  ...props
}: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex min-h-32 w-full resize-y rounded-2xl border border-pine-900/15 bg-white/80 px-4 py-3 text-[15px] leading-relaxed text-ink-900 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] transition-colors placeholder:text-ink-500/60 focus-visible:border-copper-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-500/30 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-red-600 aria-invalid:ring-red-600/15",
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };
