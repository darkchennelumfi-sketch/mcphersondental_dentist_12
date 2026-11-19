import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, HelpCircle, Phone } from "lucide-react";

import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { ServicesFilter } from "@/components/services-filter";
import { Button } from "@/components/ui/button";
import { business } from "@/lib/content";

export const metadata: Metadata = {
  title: "Dental services",
  description:
    "Explore preventive, restorative, cosmetic and orthodontic dental services at John McPherson Dental in Laramie, Wyoming.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services" },
        ]}
        eyebrow="Dental services"
        title="Dental services in Laramie"
        description="We provide personalized care and several dental treatment options with your comfort in mind. Filter by category to find the care you are looking for."
        actions={
          <>
            <Button asChild>
              <Link href="/appointments">Request an appointment</Link>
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

      <section className="relative overflow-hidden py-16 sm:py-20">
        <div className="container-page">
          <ServicesFilter />
        </div>
      </section>

      <section className="mesh-soft relative overflow-hidden border-y border-pine-900/8 py-20 sm:py-24">
        <div className="container-page grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="flex size-20 items-center justify-center rounded-[24px] bg-pine-900 text-ivory-50">
            <HelpCircle className="size-9" aria-hidden="true" />
          </div>
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.24em] text-copper-600">
              Not sure where to start?
            </p>
            <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3rem)] leading-[1.05] tracking-[-0.03em] text-pine-900">
              Tell us what is on your mind.
            </h2>
            <p className="mt-4 max-w-2xl text-[15.5px] leading-relaxed text-ink-500">
              Our team will help you choose the right next step. Every treatment
              plan is built around your comfort, with options so you can make
              the best choice for you.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild>
                <Link href="/contact-us">
                  Ask us a question
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/new-patients">New patient information</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
