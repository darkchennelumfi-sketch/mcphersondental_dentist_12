import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Mail, Phone } from "lucide-react";

import { CtaBand } from "@/components/cta-band";
import { FaqAccordion } from "@/components/faq-accordion";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { business, faqs } from "@/lib/content";

export const metadata: Metadata = {
  title: "Frequently asked questions",
  description:
    "Answers from John McPherson Dental about dental visits, brushing and flossing, periodontal disease, cosmetic dentistry, insurance, and children's visits.",
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "FAQ" },
        ]}
        eyebrow="Frequently asked questions"
        title="Answers before your visit"
        description="Do you have questions about our processes? Or about procedures? Maybe you have questions about home care or care of children. We have gathered the questions we hear most."
        actions={
          <Button asChild>
            <Link href="/contact-us">Ask us a question</Link>
          </Button>
        }
      />

      <section className="relative overflow-hidden py-16 sm:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <div>
            <SectionHeading
              eyebrow="Common questions"
              title={
                <>
                  Everything you need to{" "}
                  <span className="italic text-copper-600">get started.</span>
                </>
              }
              body="If we do not answer your question here, please send us an email or call the office."
            />
            <div className="mt-8 rounded-[28px] border border-pine-900/10 bg-white/75 px-6 shadow-[0_18px_50px_-40px_rgba(7,35,29,0.35)] sm:px-8">
              <FaqAccordion items={faqs} />
            </div>
          </div>

          <aside className="space-y-5">
            <div className="rounded-[28px] border border-pine-900/10 bg-pine-900 p-7 text-ivory-50 sm:p-8">
              <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-sage-300">
                Ask us anything
              </p>
              <h2 className="mt-3 font-display text-3xl leading-tight">
                Still have a question?
              </h2>
              <p className="mt-3 text-[14px] leading-relaxed text-ivory-100/70">
                We are happy to help with home care, procedures, insurance, or
                your child’s first visit.
              </p>
              <div className="mt-6 space-y-3">
                <a
                  href={`mailto:${business.email}`}
                  className="flex items-center gap-3 rounded-2xl border border-white/12 bg-white/5 p-3.5 text-[13px] font-semibold transition-colors hover:border-white/25 hover:bg-white/10"
                >
                  <Mail className="size-4 text-copper-500" aria-hidden="true" />
                  <span className="break-all">{business.email}</span>
                </a>
                <a
                  href={business.phoneHref}
                  className="flex items-center gap-3 rounded-2xl border border-white/12 bg-white/5 p-3.5 text-[13px] font-semibold transition-colors hover:border-white/25 hover:bg-white/10"
                >
                  <Phone className="size-4 text-copper-500" aria-hidden="true" />
                  {business.phone}
                </a>
              </div>
              <Button asChild variant="copper" className="mt-6 w-full">
                <Link href="/contact-us">
                  Send a message
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>

            <div className="rounded-[28px] border border-pine-900/10 bg-sage-100/70 p-7">
              <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-copper-600">
                Office hours
              </p>
              <p className="mt-2 font-display text-2xl leading-tight text-pine-900">
                {business.hours}
              </p>
              <p className="mt-2 text-[13.5px] leading-relaxed text-pine-800">
                {business.address}, {business.city}
              </p>
              <Button asChild variant="outline" size="sm" className="mt-4">
                <Link href="/appointments">Request an appointment</Link>
              </Button>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
