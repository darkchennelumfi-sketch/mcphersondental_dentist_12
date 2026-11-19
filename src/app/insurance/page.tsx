import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Mail, Phone, ShieldCheck } from "lucide-react";

import { CtaBand } from "@/components/cta-band";
import { FaqAccordion } from "@/components/faq-accordion";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { business, getFaqs } from "@/lib/content";

export const metadata: Metadata = {
  title: "Insurance & billing",
  description:
    "John McPherson Dental is a Delta Dental Insurance provider in Laramie, Wyoming, and is happy to submit bills to other insurers.",
};

export default function InsurancePage() {
  const insuranceFaqs = getFaqs(["insurance", "visit"]);

  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Insurance" },
        ]}
        eyebrow="Insurance & billing"
        title="Insurance, without the guesswork."
        description="Currently, we are providers for Delta Dental Insurance. If you have different insurance, we are happy to submit your bill to them."
        actions={
          <>
            <Button asChild>
              <Link href="/contact-us">Ask about coverage</Link>
            </Button>
            <Button asChild variant="outline">
              <a href={business.phoneHref}>
                <Phone aria-hidden="true" />
                {business.phone}
              </a>
            </Button>
          </>
        }
      />

      <section className="relative overflow-hidden py-20 sm:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div className="relative overflow-hidden rounded-[32px] border border-pine-900/10 bg-pine-900 p-7 text-ivory-50 sm:p-9">
            <div
              className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-copper-500/20 blur-3xl"
              aria-hidden="true"
            />
            <Badge variant="dark">Accepted insurance</Badge>
            <h2 className="mt-5 font-display text-[clamp(2.2rem,4vw,3.2rem)] leading-[1.02] tracking-[-0.03em]">
              {business.insurance}
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-ivory-100/70">
              We are providers for Delta Dental Insurance. If you have different
              insurance, we are happy to submit your bill to them.
            </p>
            <ul className="mt-7 space-y-3">
              {[
                "Delta Dental Insurance provider",
                "We can submit bills to other insurers",
                "Contact us for more information",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-[14px] text-ivory-100/80">
                  <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-copper-500/20 text-copper-500">
                    <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="copper">
                <a href={`mailto:${business.email}`}>
                  <Mail aria-hidden="true" />
                  Email the office
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-white/20 text-ivory-50 hover:border-white/40 hover:bg-white/10"
              >
                <a href={business.phoneHref}>
                  <Phone aria-hidden="true" />
                  Call the office
                </a>
              </Button>
            </div>
          </div>

          <div>
            <SectionHeading
              eyebrow="What to know"
              title={
                <>
                  Bring your coverage questions.{" "}
                  <span className="italic text-copper-600">We will help.</span>
                </>
              }
              body="Our team is dedicated to providing excellent patient-centered dentistry in a caring and professional manner."
            />
            <div className="mt-8 space-y-4">
              {[
                "We are providers for Delta Dental Insurance.",
                "If you have different insurance, we are happy to submit your bill to them.",
                "Contact us for more information about your coverage.",
                "Ask us about your visit and we will walk you through the next step.",
              ].map((item, index) => (
                <div
                  key={item}
                  className="flex items-start gap-4 rounded-2xl border border-pine-900/10 bg-white/70 p-4"
                >
                  <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-sage-100 text-[11px] font-extrabold text-pine-800">
                    {index + 1}
                  </span>
                  <p className="text-[14.5px] leading-relaxed text-ink-500">{item}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-sage-100 px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.14em] text-pine-800">
              <ShieldCheck className="size-4 text-copper-600" aria-hidden="true" />
              Delta Dental provider
            </div>
          </div>
        </div>
      </section>

      <section className="mesh-soft relative overflow-hidden border-y border-pine-900/8 py-20 sm:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:gap-14">
          <div>
            <SectionHeading
              eyebrow="Insurance questions"
              title={
                <>
                  A few answers,{" "}
                  <span className="italic text-copper-600">up front.</span>
                </>
              }
            />
            <div className="mt-8 rounded-[26px] border border-pine-900/10 bg-white/75 px-6">
              <FaqAccordion items={insuranceFaqs} />
            </div>
          </div>
          <div className="flex flex-col justify-center rounded-[28px] border border-pine-900/10 bg-white/75 p-7 sm:p-8">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-copper-600">
              Still unsure?
            </p>
            <h2 className="mt-3 font-display text-3xl leading-tight tracking-[-0.02em] text-pine-900">
              Talk to a real person.
            </h2>
            <p className="mt-3 text-[14.5px] leading-relaxed text-ink-500">
              Call or email with your insurance question and our team will help
              you understand the next step.
            </p>
            <div className="mt-6 space-y-3">
              <Button asChild className="w-full">
                <a href={business.phoneHref}>
                  <Phone aria-hidden="true" />
                  {business.phone}
                </a>
              </Button>
              <Button asChild variant="outline" className="w-full">
                <Link href="/contact-us">
                  Send a message
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
