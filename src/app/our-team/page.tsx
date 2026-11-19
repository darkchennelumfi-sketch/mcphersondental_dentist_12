import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Quote, Star } from "lucide-react";

import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { team } from "@/lib/content";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Our team",
  description:
    "Meet the team at John McPherson Dental in Laramie, Wyoming — Dr. John McPherson, hygienist Tanna, and a friendly front office and clinical team.",
};

export default function OurTeamPage() {
  const [dentist, ...rest] = team;

  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About", href: "/about" },
          { label: "Our team" },
        ]}
        eyebrow="Our team"
        title="Meet your Laramie dental team"
        description="The quality, expertise, and professionalism of the office is well known in town. If you long for a dentist and crew that can put you at ease, you have come to the right place!"
        actions={
          <Button asChild>
            <Link href="/appointments">Request an appointment</Link>
          </Button>
        }
      />

      <section className="relative overflow-hidden py-20 sm:py-24">
        <div className="container-page">
          <Reveal>
            <article className="grid overflow-hidden rounded-[32px] border border-pine-900/10 bg-white/70 shadow-[0_30px_80px_-50px_rgba(7,35,29,0.45)] lg:grid-cols-[0.85fr_1.15fr]">
              <div className="relative flex min-h-[340px] items-end overflow-hidden bg-pine-900 p-8 text-ivory-50 sm:p-10">
                <div
                  className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full bg-copper-500/20 blur-3xl"
                  aria-hidden="true"
                />
                <div
                  className="dot-grid pointer-events-none absolute inset-0 opacity-[0.08]"
                  aria-hidden="true"
                />
                <div className="relative">
                  <span className="inline-flex size-24 items-center justify-center rounded-[28px] border border-white/15 bg-white/10 font-display text-4xl text-ivory-50 backdrop-blur-sm">
                    {dentist.initials}
                  </span>
                  <p className="mt-6 text-[11px] font-extrabold uppercase tracking-[0.22em] text-sage-300">
                    {dentist.role}
                  </p>
                  <h2 className="mt-2 font-display text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.02] tracking-[-0.03em]">
                    {dentist.name}
                  </h2>
                  <p className="mt-4 max-w-md text-[14.5px] leading-relaxed text-ivory-100/70">
                    {dentist.bio}
                  </p>
                </div>
              </div>

              <div className="flex flex-col justify-center p-7 sm:p-10">
                <div className="flex items-center gap-2 text-copper-500">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="size-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <blockquote className="mt-5">
                  <Quote className="mb-3 size-8 text-copper-500" aria-hidden="true" />
                  <p className="font-display text-[clamp(1.5rem,2.6vw,2.2rem)] leading-[1.3] tracking-[-0.02em] text-pine-900">
                    “{dentist.quote}”
                  </p>
                  <footer className="mt-5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-copper-600">
                    {dentist.quoteBy}
                  </footer>
                </blockquote>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button asChild>
                    <Link href="/appointments">
                      Book a visit
                      <ArrowRight aria-hidden="true" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline">
                    <Link href="/about">About the practice</Link>
                  </Button>
                </div>
              </div>
            </article>
          </Reveal>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {rest.map((member, index) => (
              <Reveal key={member.name} delay={index * 0.08}>
                <article className="flex h-full flex-col rounded-[28px] border border-pine-900/10 bg-white/70 p-7 sm:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className={cn(
                        "inline-flex size-16 items-center justify-center rounded-2xl font-display text-2xl",
                        index === 0
                          ? "bg-sage-100 text-pine-800"
                          : "bg-copper-500/10 text-copper-600",
                      )}
                    >
                      {member.initials}
                    </span>
                    <Badge variant="outline">{member.role}</Badge>
                  </div>
                  <h2 className="mt-6 font-display text-3xl leading-tight tracking-[-0.02em] text-pine-900">
                    {member.name}
                  </h2>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-ink-500">
                    {member.bio}
                  </p>
                  <blockquote className="mt-auto pt-6">
                    <p className="border-l-2 border-copper-500/40 pl-4 text-[14px] italic leading-relaxed text-pine-800">
                      “{member.quote}”
                    </p>
                    <footer className="mt-2 pl-4 text-[10px] font-extrabold uppercase tracking-[0.18em] text-copper-600">
                      {member.quoteBy}
                    </footer>
                  </blockquote>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mesh-soft relative overflow-hidden border-y border-pine-900/8 py-20 sm:py-24">
        <div className="container-page grid items-center gap-12 lg:grid-cols-[1fr_0.85fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Join our dental family"
              title={
                <>
                  Care that feels{" "}
                  <span className="italic text-copper-600">personal.</span>
                </>
              }
              body="We are committed to education and state of the art technologies that enable us to provide dental care for each patient in the same way we would treat our families."
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild>
                <Link href="/appointments">
                  Request an appointment
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/contact-us">Contact the office</Link>
              </Button>
            </div>
          </div>
          <Reveal>
            <div className="overflow-hidden rounded-[32px] border border-pine-900/10 bg-sage-100">
              <Image
                src="/assets/images/cuteKid.jpg"
                alt="A smiling child"
                width={1800}
                height={738}
                className="aspect-[4/3] size-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
