import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

import { ContactForm } from "@/components/contact-form";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { business } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact us",
  description:
    "Contact John McPherson Dental at (307) 742-2328 or mcphersondental@gmail.com. Visit us at 1255 N. 15th Street, Laramie, Wyoming.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact us" },
        ]}
        eyebrow="Contact us"
        title="We are happy to help."
        description="Call, email, or send us a message. We are open Mon-Fri, 8-12 and 1-5 at 1255 N. 15th Street in Laramie, Wyoming."
        actions={
          <>
            <Button asChild>
              <a href={business.phoneHref}>
                <Phone aria-hidden="true" />
                {business.phone}
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href={`mailto:${business.email}`}>
                <Mail aria-hidden="true" />
                Email the office
              </a>
            </Button>
          </>
        }
      />

      <section className="relative overflow-hidden py-16 sm:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div>
            <SectionHeading
              eyebrow="Send a message"
              title={
                <>
                  Tell us how we can{" "}
                  <span className="italic text-copper-600">help.</span>
                </>
              }
              body="Share a question or request and our team will follow up. If you need an appointment, you can also use the appointment request form."
            />
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>

          <div className="space-y-5">
            <div className="rounded-[28px] border border-pine-900/10 bg-white/75 p-7 sm:p-8">
              <h2 className="font-display text-3xl leading-tight tracking-[-0.02em] text-pine-900">
                Visit us
              </h2>
              <div className="mt-6 space-y-4">
                <a
                  href={business.mapUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="flex items-start gap-3 transition-colors hover:text-copper-600"
                >
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-sage-100 text-pine-800">
                    <MapPin className="size-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-[10px] font-extrabold uppercase tracking-[0.18em] text-copper-600">
                      Address
                    </span>
                    <span className="mt-1 block text-[14.5px] font-semibold leading-relaxed text-pine-900">
                      {business.address}
                      <br />
                      {business.city}
                    </span>
                  </span>
                </a>

                <div className="flex items-start gap-3">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-sage-100 text-pine-800">
                    <Clock className="size-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-[10px] font-extrabold uppercase tracking-[0.18em] text-copper-600">
                      Hours
                    </span>
                    <span className="mt-1 block text-[14.5px] font-semibold leading-relaxed text-pine-900">
                      {business.hours}
                    </span>
                  </span>
                </div>

                <a
                  href={business.phoneHref}
                  className="flex items-start gap-3 transition-colors hover:text-copper-600"
                >
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-sage-100 text-pine-800">
                    <Phone className="size-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-[10px] font-extrabold uppercase tracking-[0.18em] text-copper-600">
                      Phone
                    </span>
                    <span className="mt-1 block text-[14.5px] font-semibold leading-relaxed text-pine-900">
                      {business.phone}
                    </span>
                  </span>
                </a>

                <a
                  href={`mailto:${business.email}`}
                  className="flex items-start gap-3 transition-colors hover:text-copper-600"
                >
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-sage-100 text-pine-800">
                    <Mail className="size-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-[10px] font-extrabold uppercase tracking-[0.18em] text-copper-600">
                      Email
                    </span>
                    <span className="mt-1 block break-all text-[14.5px] font-semibold leading-relaxed text-pine-900">
                      {business.email}
                    </span>
                  </span>
                </a>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild>
                  <Link href="/appointments">
                    Request an appointment
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild variant="outline">
                  <a href={business.mapUrl} target="_blank" rel="noreferrer noopener">
                    Directions
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                </Button>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[28px] border border-pine-900/10 bg-sage-100 p-7">
              <div className="hairline-grid absolute inset-0 opacity-70" aria-hidden="true" />
              <div className="relative flex min-h-[190px] flex-col justify-between">
                <span className="inline-flex w-fit items-center gap-2 rounded-full bg-ivory-50/90 px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-pine-900 backdrop-blur-sm">
                  <MapPin className="size-3.5 text-copper-600" aria-hidden="true" />
                  Laramie, Wyoming
                </span>
                <div className="mx-auto flex size-16 items-center justify-center rounded-full border border-copper-500/30 bg-ivory-50 shadow-lg">
                  <MapPin className="size-7 text-copper-600" aria-hidden="true" />
                </div>
                <p className="rounded-2xl bg-ivory-50/90 p-4 text-[13px] font-semibold leading-relaxed text-pine-900 backdrop-blur-sm">
                  {business.address}, {business.city}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mesh-dark grain relative overflow-hidden py-16 sm:py-20">
        <div className="container-page flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-sage-300">
              Prefer to call?
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.9rem,3.4vw,2.8rem)] leading-[1.05] tracking-[-0.03em] text-ivory-50">
              We are a phone call away.
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg" variant="copper">
              <a href={business.phoneHref}>
                <Phone aria-hidden="true" />
                {business.phone}
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/20 text-ivory-50 hover:border-white/40 hover:bg-white/10"
            >
              <a href={`mailto:${business.email}`}>
                <Mail aria-hidden="true" />
                {business.email}
              </a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
