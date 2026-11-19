import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="mesh-soft grain relative overflow-hidden py-24 sm:py-32">
      <div className="container-page relative max-w-2xl text-center">
        <p className="text-[11px] font-extrabold uppercase tracking-[0.24em] text-copper-600">
          404 — Page not found
        </p>
        <h1 className="mt-5 font-display text-[clamp(2.6rem,6vw,4.5rem)] leading-[1.02] tracking-[-0.035em] text-pine-900">
          This page took a different path.
        </h1>
        <p className="mt-5 text-[16px] leading-relaxed text-ink-500">
          The page you are looking for may have moved. Head back home or request
          an appointment and we will help you find what you need.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild>
            <Link href="/">Back to home</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/contact-us">Contact us</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
