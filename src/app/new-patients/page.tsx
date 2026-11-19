import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Heart, Phone, ShieldCheck, Sparkles } from "lucide-react";

import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { business, values } from "@/lib/content";

export const metadata: Metadata = {
  title: "New patients",
  description:
    "New to John McPherson Dental? Learn what to expect, how we welcome children from age 3, and how Delta Dental insurance works at our Laramie office.",
};

export default function NewPatientsPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "New patients" },
        ]}
        eyebrow="New patients"
        title="Your first visit, made simple."
        description="Welcome to your hometown Laramie Wyoming dentist. John McPherson has been practicing in Laramie since 2004, and the quality, expertise, and professionalism of the office is well known in town."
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
        image={{
          src: "/assets/images/waiting_room_2.jpg",
          alt: "Comfortable waiting room with warm colors",
          width: 1000,
          height: 750,
        }}
      />

      <section className="relative overflow-hidden py-20 sm:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="What to expect"
              title={
                <>
                  Care that starts with{" "}
                  <span className="italic text-copper-600">listening.</span>
                </>
              }
              body="We want every visit to feel personal. Our team is dedicated to providing excellent patient-centered dentistry in a caring and professional manner, with treatment options so you can make the best choice for you."
            />
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {values.map((value) => (
                <li
                  key={value.title}
                  className="flex items-start gap-3 rounded-2xl border border-pine-900/10 bg-white/70 p-4"
                >
                  <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-sage-100 text-pine-800">
                    <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
                  </span>
                  <span className="text-[14px] leading-relaxed text-ink-500">
                    {value.body}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-8 rounded-[24px] border border-pine-900/10 bg-pine-900 p-6 text-ivory-50">
              <div className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.2em] text-sage-300">
                <Sparkles className="size-3.5 text-copper-500" aria-hidden="true" />
                Your first appointment
              </div>
              <p className="mt-3 text-[15px] leading-relaxed text-ivory-100/75">
                Call {business.phone}, email {business.email}, or request an
                appointment online. We are open Mon-Fri, 8-12 and 1-5 at{" "}
                {business.address}, {business.city}.
              </p>
              <Button asChild variant="copper" className="mt-5">
                <Link href="/appointments">
                  Request an appointment
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>

          <Reveal>
            <div className="relative">
              <div className="overflow-hidden rounded-[32px] bg-sage-100">
                <Image
                  src="/assets/images/cuteKid.jpg"
                  alt="A smiling child"
                  width={1800}
                  height={738}
                  className="aspect-[4/5] size-full object-cover"
                />
              </div>
              <div className="glass absolute -bottom-5 left-5 right-5 rounded-[22px] p-5 shadow-[0_24px_60px_-30px_rgba(7,35,29,0.4)] sm:left-8 sm:right-8">
                <div className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-copper-600">
                  <Heart className="size-3.5" aria-hidden="true" />
                  Children welcome
                </div>
                <p className="mt-2 font-display text-2xl leading-tight text-pine-900">
                  A “happy visit” from age 3
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mesh-soft relative overflow-hidden border-y border-pine-900/8 py-20 sm:py-24">
        <div className="container-page grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="rounded-[28px] border border-pine-900/10 bg-white/75 p-7 sm:p-9">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-copper-600">
              Children are welcome
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.9rem,3.4vw,2.8rem)] leading-[1.06] tracking-[-0.03em] text-pine-900">
              We love kids.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-ink-500">
              We sure do! We love kids. We usually start seeing children at age
              3. We want your kids to have a positive dental experience, so we
              start with a “happy visit” where we introduce them to their dentist
              and dental hygienist. A “no pressure” first appointment. If they
              are loving the experience, we will proceed with cleaning and
              polishing.
            </p>
          </div>

          <div className="rounded-[28px] border border-pine-900/10 bg-white/75 p-7 sm:p-9">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-copper-600">
              Insurance
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.9rem,3.4vw,2.8rem)] leading-[1.06] tracking-[-0.03em] text-pine-900">
              {business.insurance} provider
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-ink-500">
              Currently, we are providers for Delta Dental Insurance. If you have
              different insurance, we are happy to submit your bill to them.
              Contact us for more information.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-sage-100 px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.14em] text-pine-800">
              <ShieldCheck className="size-4 text-copper-600" aria-hidden="true" />
              Delta Dental
            </div>
            <div className="mt-6">
              <Button asChild variant="outline">
                <Link href="/insurance">Insurance details</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
