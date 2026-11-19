import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  body,
  align = "left",
  tone = "light",
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  body?: React.ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? (
        <p
          className={cn(
            "mb-4 flex items-center gap-3 text-[11px] font-extrabold uppercase tracking-[0.24em]",
            align === "center" && "justify-center",
            tone === "dark" ? "text-sage-300" : "text-copper-600",
          )}
        >
          <span className="inline-block size-1.5 rounded-full bg-copper-500" />
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={cn(
          "font-display text-[clamp(2rem,4.2vw,3.4rem)] font-medium leading-[1.04] tracking-[-0.03em]",
          tone === "dark" ? "text-ivory-50" : "text-pine-900",
        )}
      >
        {title}
      </h2>
      {body ? (
        <p
          className={cn(
            "mt-5 text-[16px] leading-relaxed sm:text-[17px]",
            tone === "dark" ? "text-ivory-100/75" : "text-ink-500",
          )}
        >
          {body}
        </p>
      ) : null}
    </div>
  );
}
