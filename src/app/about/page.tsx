import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Heart,
  Quote,
  ShieldCheck,
  SlidersHorizontal,
  Users,
} from "lucide-react";

import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { business, values } from "@/lib/content";

export const metadata: Metadata = {
  title: "About the practice",
  description:
    "Learn about John McPherson Dental, a hometown Laramie, Wyoming practice serving patients since 2004 with comfortable, patient-centered dental care.",
};

const valueIcons = {
  heart: Heart,
  sliders: SlidersHorizontal,
  users: Users,
  shield: ShieldCheck,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About" },
        ]}
        eyebrow="About the practice"
        title="About John McPherson Dental"
        description="A hometown Laramie dentist with a simple promise: comprehensive, quality, and comfortable dental care for every patient who walks through the door."
        actions={
          <>
            <Button asChild>
              <Link href="/appointments">Request an appointment</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/our-team">Meet your team</Link>
            </Button>
          </>
        }
        image={{
          src: "/assets/images/people.jpg",
          alt: "Smiles at John McPherson Dental",
          width: 1280,
          height: 1200,
        }}
      />

      <section className="relative overflow-hidden py-20 sm:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <div className="relative">
              <div className="absolute -inset-3 rounded-[34px] border border-copper-500/20" aria-hidden="true" />
              <div className="relative overflow-hidden rounded-[30px] bg-sage-100">
                <Image
                  src="/assets/images/HappyOlderCouple2.jpg"
                  alt="A smiling couple"
                  width={1800}
                  height={842}
                  className="aspect-[5/4] size-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 left-6 right-6 rounded-[22px] border border-pine-900/10 bg-ivory-50/95 p-5 shadow-[0_24px_60px_-30px_rgba(7,35,29,0.4)] backdrop-blur-sm sm:left-10 sm:right-auto sm:max-w-[260px]">
                <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-copper-600">
                  Practicing in Laramie
                </p>
                <p className="mt-1 font-display text-4xl leading-none text-pine-900">
                  Since 2004
                </p>
                <p className="mt-2 text-[12px] leading-relaxed text-ink-500">
                  Quality, expertise, and professionalism, well known in town.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="lg:pt-6">
            <SectionHeading
              eyebrow="Our mission"
              title={
                <>
                  Relationships first.{" "}
                  <span className="italic text-copper-600">Dentistry second.</span>
                </>
              }
            />
            <blockquote className="relative mt-7 rounded-[26px] border border-pine-900/10 bg-white/70 p-7 sm:p-9">
              <Quote className="mb-4 size-8 text-copper-500" aria-hidden="true" />
              <p className="font-display text-[clamp(1.35rem,2.4vw,1.9rem)] leading-[1.35] tracking-[-0.02em] text-pine-900">
                Our mission is to establish relationships with patients of all
                ages that build trust to provide comprehensive, quality, and
                comfortable dental care.
              </p>
            </blockquote>
            <p className="mt-6 text-[15.5px] leading-relaxed text-ink-500">
              Our team is dedicated to providing excellent patient-centered
              dentistry in a caring and professional manner. We are committed to
              education and state of the art technologies that enable us to
              provide dental care for each patient in the same way we would
              treat our families.
            </p>
            <p className="mt-4 text-[15.5px] leading-relaxed text-ink-500">
              Welcome to your hometown Laramie Wyoming dentist. John McPherson
              has been practicing in Laramie since {business.since}, and the
              quality, expertise, and professionalism of the office is well
              known in town. If you long for a dentist and crew that can put you
              at ease, you have come to the right place!
            </p>
            <Button asChild className="mt-7" variant="outline">
              <Link href="/our-office">
                See our office
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="mesh-soft relative overflow-hidden border-y border-pine-900/8 py-20 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="What you can expect"
            title={
              <>
                The details that make a{" "}
                <span className="italic text-copper-600">difference.</span>
              </>
            }
            body="Personalized care with your comfort in mind, clear treatment options, friendly people, and an evidence based approach."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => {
              const Icon = valueIcons[value.icon];
              return (
                <Reveal key={value.title} delay={index * 0.07}>
                  <div className="h-full rounded-[24px] border border-pine-900/10 bg-white/70 p-6">
                    <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-sage-100 text-pine-800">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 font-display text-[24px] leading-tight text-pine-900">
                      {value.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-ink-500">
                      {value.body}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-20 sm:py-24">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Why Laramie chooses us"
              title={
                <>
                  A dentist and crew that put you{" "}
                  <span className="italic text-copper-600">at ease.</span>
                </>
              }
              body="The quality, expertise, and professionalism of the office is well known in town. We treat every patient the same way we would treat our families."
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild>
                <Link href="/testimonials">
                  Read patient stories
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="ghost">
                <Link href="/new-patients">New patient information</Link>
              </Button>
            </div>
          </div>
          <Reveal>
            <div className="relative overflow-hidden rounded-[32px] bg-sage-100">
              <Image
                src="/assets/images/cuteKid.jpg"
                alt="A smiling child"
                width={1800}
                height={738}
                className="aspect-[16/10] size-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-pine-950/45 to-transparent" aria-hidden="true" />
              <div className="absolute inset-x-0 bottom-0 p-7">
                <p className="font-display text-3xl leading-tight text-ivory-50">
                  We love kids.
                </p>
                <p className="mt-2 max-w-sm text-[14px] leading-relaxed text-ivory-100/80">
                  We usually start seeing children at age 3, beginning with a
                  “happy visit” and a no pressure first appointment.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
