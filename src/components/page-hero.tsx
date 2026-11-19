import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type Crumb = { label: string; href?: string };

export function PageHero({
  eyebrow,
  title,
  description,
  actions,
  aside,
  image,
  breadcrumbs,
  badge,
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  actions?: React.ReactNode;
  aside?: React.ReactNode;
  image?: { src: string; alt: string; width: number; height: number };
  breadcrumbs?: Crumb[];
  badge?: string;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "mesh-soft grain relative overflow-hidden border-b border-pine-900/8",
        className,
      )}
    >
      <div
        className="pointer-events-none absolute -right-24 top-10 size-[420px] rounded-full border border-pine-900/8"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-10 top-24 size-[260px] rounded-full border border-copper-500/15"
        aria-hidden="true"
      />
      <div className="container-page relative py-12 sm:py-16 lg:py-20">
        {breadcrumbs?.length ? (
          <nav aria-label="Breadcrumb" className="mb-7">
            <ol className="flex flex-wrap items-center gap-1.5 text-[12px] font-semibold text-ink-500">
              {breadcrumbs.map((crumb, index) => (
                <li key={`${crumb.label}-${index}`} className="flex items-center gap-1.5">
                  {index > 0 ? (
                    <ChevronRight className="size-3 text-pine-900/30" aria-hidden="true" />
                  ) : null}
                  {crumb.href ? (
                    <Link
                      href={crumb.href}
                      className="rounded-sm transition-colors hover:text-copper-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-500"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-pine-800">
                      {crumb.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}

        <div
          className={cn(
            "grid items-center gap-10",
            (aside || image) && "lg:grid-cols-[1.15fr_0.85fr] lg:gap-14",
          )}
        >
          <div className="max-w-3xl">
            {badge ? <Badge className="mb-5">{badge}</Badge> : null}
            {eyebrow ? (
              <p className="mb-4 flex items-center gap-3 text-[11px] font-extrabold uppercase tracking-[0.24em] text-copper-600">
                <span className="inline-block size-1.5 rounded-full bg-copper-500" />
                {eyebrow}
              </p>
            ) : null}
            <h1 className="text-balance font-display text-[clamp(2.4rem,5.6vw,4.6rem)] font-medium leading-[1.02] tracking-[-0.035em] text-pine-900">
              {title}
            </h1>
            {description ? (
              <div className="mt-6 max-w-2xl text-[16px] leading-relaxed text-ink-500 sm:text-[17px]">
                {description}
              </div>
            ) : null}
            {actions ? (
              <div className="mt-8 flex flex-wrap items-center gap-3">{actions}</div>
            ) : null}
          </div>

          {aside ? <div className="relative">{aside}</div> : null}

          {!aside && image ? (
            <div className="relative">
              <div className="absolute -inset-3 rounded-[36px] border border-copper-500/20" aria-hidden="true" />
              <div className="relative aspect-[5/4] overflow-hidden rounded-[32px] bg-sage-100 shadow-[0_30px_80px_-40px_rgba(7,35,29,0.55)]">
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  className="size-full object-cover"
                  priority
                />
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
