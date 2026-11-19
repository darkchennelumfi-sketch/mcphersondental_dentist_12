import Link from "next/link";
import { ArrowRight, CalendarDays, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { business } from "@/lib/content";

export function CtaBand({
  title = "Don’t wait any longer. Start getting the dental care you deserve.",
  body = "Schedule your visit today. We look forward to providing years of service.",
  primaryLabel = "Request an appointment",
  primaryHref = "/appointments",
  secondaryLabel = "Call the office",
  secondaryHref = business.phoneHref,
}: {
  title?: string;
  body?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}) {
  return (
    <section className="mesh-dark grain relative overflow-hidden py-20 sm:py-24">
      <div
        className="pointer-events-none absolute -left-24 bottom-0 size-[420px] rounded-full border border-white/10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-16 top-0 size-[320px] rounded-full bg-copper-500/10 blur-3xl"
        aria-hidden="true"
      />
      <div className="container-page relative flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <p className="mb-4 flex items-center gap-3 text-[11px] font-extrabold uppercase tracking-[0.24em] text-sage-300">
            <span className="inline-block size-1.5 rounded-full bg-copper-500" />
            Your next visit
          </p>
          <h2 className="text-balance font-display text-[clamp(2rem,4.2vw,3.5rem)] font-medium leading-[1.04] tracking-[-0.03em] text-ivory-50">
            {title}
          </h2>
          <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-ivory-100/70">
            {body}
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Button asChild size="lg" variant="copper">
            <Link href={primaryHref}>
              <CalendarDays aria-hidden="true" />
              {primaryLabel}
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-white/20 text-ivory-50 hover:border-white/40 hover:bg-white/10"
          >
            <a href={secondaryHref}>
              <Phone aria-hidden="true" />
              {secondaryLabel}
            </a>
          </Button>
        </div>
      </div>
      <div className="container-page relative mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/10 pt-6 text-[12px] font-semibold uppercase tracking-[0.14em] text-ivory-100/55">
        <span>{business.hours}</span>
        <span className="hidden size-1 rounded-full bg-copper-500 sm:block" />
        <span>{business.address}, {business.city}</span>
        <span className="hidden size-1 rounded-full bg-copper-500 sm:block" />
        <span className="inline-flex items-center gap-2">
          <ArrowRight className="size-3.5" aria-hidden="true" />
          {business.phone}
        </span>
      </div>
    </section>
  );
}
