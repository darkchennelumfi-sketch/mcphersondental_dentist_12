import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { ServiceIcon } from "@/components/service-icon";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Service } from "@/lib/content";

export function ServiceCard({
  service,
  className,
}: {
  service: Service;
  className?: string;
}) {
  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-pine-900/10 bg-white/75 p-6 shadow-[0_18px_50px_-34px_rgba(7,35,29,0.35)] transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-pine-900/20 hover:shadow-[0_28px_60px_-34px_rgba(7,35,29,0.45)] sm:p-7",
        className,
      )}
    >
      <div className="mb-5 flex items-start justify-between gap-3">
        <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-sage-100 text-pine-800 transition-colors duration-300 group-hover:bg-pine-900 group-hover:text-ivory-50">
          <ServiceIcon icon={service.icon} />
        </span>
        <Badge variant="outline">{service.category}</Badge>
      </div>

      <h3 className="font-display text-[26px] leading-[1.1] tracking-[-0.02em] text-pine-900">
        <Link
          href={`/services/${service.slug}`}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-500 focus-visible:ring-offset-4"
        >
          <span className="absolute inset-0" aria-hidden="true" />
          {service.name}
        </Link>
      </h3>
      <p className="mt-3 flex-1 text-[14.5px] leading-relaxed text-ink-500">
        {service.short}
      </p>
      <span className="mt-6 inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-copper-600">
        Explore service
        <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
      </span>
    </article>
  );
}
