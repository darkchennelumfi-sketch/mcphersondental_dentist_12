import Link from "next/link";

import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 44 44"
      aria-hidden="true"
      className={cn("size-11", className)}
    >
      <rect width="44" height="44" rx="15" fill="#0B3128" />
      <path
        d="M22 9.2c-5.9 0-9.8 3.7-9.8 8.9 0 4 2 6.6 3 9.9.6 2 .9 4.4 1.9 6.3.8 1.6 2.9 1.5 3.5-.2.7-1.9 1-4.2 1.7-6.2.2-.6 1.1-.6 1.4 0 .6 2 1 4.2 1.7 6.2.6 1.7 2.7 1.8 3.5.2 1-1.9 1.3-4.3 1.9-6.3 1-3.3 3-5.9 3-9.9 0-5.2-3.9-8.9-9.8-8.9Z"
        fill="#FBF8F2"
      />
      <circle cx="30.7" cy="14.2" r="2.1" fill="#B86B43" />
    </svg>
  );
}

export function Logo({
  className,
  tone = "light",
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  return (
    <Link
      href="/"
      className={cn(
        "group inline-flex items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-500 focus-visible:ring-offset-4 focus-visible:ring-offset-transparent",
        className,
      )}
      aria-label="John McPherson Dental — home"
    >
      <LogoMark className="size-10 transition-transform duration-300 group-hover:-rotate-3 sm:size-11" />
      <span className="flex flex-col">
        <span
          className={cn(
            "font-display text-[21px] font-semibold leading-[1.05] tracking-[-0.02em] sm:text-[23px]",
            tone === "dark" ? "text-ivory-50" : "text-pine-900",
          )}
        >
          John McPherson
        </span>
        <span
          className={cn(
            "text-[9px] font-extrabold uppercase leading-none tracking-[0.36em]",
            tone === "dark" ? "text-sage-300" : "text-copper-600",
          )}
        >
          Dental
        </span>
      </span>
    </Link>
  );
}
