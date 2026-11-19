import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";

import { AppointmentForm } from "@/components/appointment-form";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { business } from "@/lib/content";

export const metadata: Metadata = {
  title: "Request an appointment",
  description:
    "Request a dental appointment at John McPherson Dental in Laramie, Wyoming. Call (307) 742-2328 or send a request online.",
};

export default function AppointmentsPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Appointments" },
        ]}
        eyebrow="Request an appointment"
        title="Schedule your visit today."
        description="Start seeing our team of excellent dental professionals. We look forward to providing years of service."
        actions={
          <Button asChild variant="outline">
            <a href={business.phoneHref}>
              <Phone aria-hidden="true" />
              Call {business.phone}
            </a>
          </Button>
        }
      />

      <section className="relative overflow-hidden py-16 sm:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <div>
            <SectionHeading
              eyebrow="Three quick steps"
              title={
                <>
                  Tell us what you{" "}
                  <span className="italic text-copper-600">need.</span>
                </>
              }
              body="Share a few details and our team will follow up to confirm your visit. This is a request, not a confirmed appointment."
            />
            <div className="mt-8">
              <AppointmentForm />
            </div>
          </div>

          <aside className="space-y-5">
            <div className="rounded-[28px] border border-pine-900/10 bg-white/75 p-7 sm:p-8">
              <Badge variant="outline">Prefer to talk?</Badge>
              <h2 className="mt-4 font-display text-3xl leading-tight tracking-[-0.02em] text-pine-900">
                We are here to help.
              </h2>
              <div className="mt-6 space-y-4">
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
                    <span className="mt-1 block text-[14.5px] font-semibold text-pine-900">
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
                    <span className="mt-1 block break-all text-[14.5px] font-semibold text-pine-900">
                      {business.email}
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
                    <span className="mt-1 block text-[14.5px] font-semibold text-pine-900">
                      {business.hours}
                    </span>
                  </span>
                </div>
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
              </div>
            </div>

            <div className="rounded-[28px] border border-pine-900/10 bg-sage-100/70 p-7">
              <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-copper-600">
                Online scheduling portal
              </p>
              <p className="mt-2 text-[13.5px] leading-relaxed text-pine-800">
                Prefer the practice’s scheduling portal? You can still use the
                SmileReminder scheduling page to request a time.
              </p>
              <Button asChild variant="outline" className="mt-4">
                <a
                  href={business.schedulingUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  Use the scheduling portal
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
            </div>

            <div className="rounded-[28px] border border-pine-900/10 bg-white/75 p-6">
              <p className="text-[12px] leading-relaxed text-ink-500">
                Need to change an existing appointment? Call the office at{" "}
                <a
                  href={business.phoneHref}
                  className="font-semibold text-copper-600 underline-offset-4 hover:underline"
                >
                  {business.phone}
                </a>{" "}
                and our team will help.
              </p>
              <Link
                href="/faq"
                className="mt-3 inline-flex text-[11px] font-extrabold uppercase tracking-[0.15em] text-copper-600 hover:text-copper-500"
              >
                Read common questions
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
