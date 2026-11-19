import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Quote, Star } from "lucide-react";

import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { TestimonialCarousel } from "@/components/testimonial-carousel";
import { Button } from "@/components/ui/button";
import { business, testimonials } from "@/lib/content";

export const metadata: Metadata = {
  title: "Patient testimonials",
  description:
    "Read real patient testimonials about Dr. John McPherson, hygienist Tanna, and the caring team at John McPherson Dental in Laramie, Wyoming.",
};

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Testimonials" },
        ]}
        eyebrow="Patient testimonials"
        title="Real words from real patients"
        description="Our patients describe the care at John McPherson Dental as professional, trustworthy, and personal. Here are a few of the words they have shared."
        actions={
          <Button asChild>
            <Link href="/appointments">Request an appointment</Link>
          </Button>
        }
      />

      <section className="mesh-dark grain relative overflow-hidden py-20 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="In their words"
            tone="dark"
            title={
              <>
                The kind of care that{" "}
                <span className="italic text-sage-300">earns trust.</span>
              </>
            }
            body="Dr. McPherson is very professional and patients believe he is trustworthy and up-to-date with all new procedures."
          />
          <div className="mt-10">
            <TestimonialCarousel tone="dark" />
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-20 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="More patient stories"
            title={
              <>
                Straight from the{" "}
                <span className="italic text-copper-600">Laramie community.</span>
              </>
            }
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <Reveal key={testimonial.name} delay={index * 0.08}>
                <figure className="flex h-full flex-col rounded-[26px] border border-pine-900/10 bg-white/75 p-7 shadow-[0_18px_50px_-36px_rgba(7,35,29,0.35)]">
                  <div className="flex items-center gap-1 text-copper-500">
                    {Array.from({ length: 5 }).map((_, starIndex) => (
                      <Star key={starIndex} className="size-3.5 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <Quote className="mt-5 size-7 text-copper-500/70" aria-hidden="true" />
                  <blockquote className="mt-3 flex-1">
                    <p className="text-[15px] leading-relaxed text-ink-500">
                      “{testimonial.quote}”
                    </p>
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3 border-t border-pine-900/10 pt-4">
                    <span className="inline-flex size-9 items-center justify-center rounded-full bg-sage-100 text-[11px] font-extrabold text-pine-800">
                      {testimonial.name
                        .split(" ")
                        .map((part) => part[0])
                        .join("")}
                    </span>
                    <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-pine-900">
                      {testimonial.name}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mesh-soft relative overflow-hidden border-y border-pine-900/8 py-16 sm:py-20">
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-6 rounded-[28px] border border-pine-900/10 bg-white/75 p-7 sm:p-9 lg:flex-row lg:items-center">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-copper-600">
                Google reviews
              </p>
              <h2 className="mt-3 font-display text-[clamp(1.9rem,3.4vw,2.8rem)] leading-[1.05] tracking-[-0.03em] text-pine-900">
                Read more from our patients.
              </h2>
              <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ink-500">
                See the full set of reviews for John McPherson Dental on Google.
              </p>
            </div>
            <Button asChild variant="outline" size="lg" className="shrink-0">
              <a
                href={business.reviewsUrl}
                target="_blank"
                rel="noreferrer noopener"
              >
                More testimonials
                <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
