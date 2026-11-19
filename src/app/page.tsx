import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  Clock,
  Heart,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Users,
} from "lucide-react";

import { Counter } from "@/components/counter";
import { CtaBand } from "@/components/cta-band";
import { FaqAccordion } from "@/components/faq-accordion";
import { Reveal, Stagger, StaggerItem } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { TestimonialCarousel } from "@/components/testimonial-carousel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  business,
  faqs,
  officeFeatures,
  services,
  stats,
  values,
} from "@/lib/content";

const valueIcons = {
  heart: Heart,
  sliders: SlidersHorizontal,
  users: Users,
  shield: ShieldCheck,
};

const featuredServices = services.filter((service) =>
  ["cleanings", "fillings", "extractions", "crowns-bridges-veneers"].includes(
    service.slug,
  ),
);

export default function HomePage() {
  return (
    <>
      <section className="mesh-hero grain relative overflow-hidden">
        <div
          className="pointer-events-none absolute -left-32 top-24 size-[460px] rounded-full border border-pine-900/8"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -left-16 top-40 size-[260px] rounded-full border border-copper-500/20"
          aria-hidden="true"
        />
        <div className="container-page relative grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:py-24">
          <div className="relative z-10 max-w-2xl">
            <Badge className="mb-6 border-copper-500/25 bg-copper-500/10 text-copper-600">
              <Sparkles className="size-3.5" aria-hidden="true" />
              Your Laramie, Wyoming Dentist
            </Badge>
            <h1 className="text-balance font-display text-[clamp(2.7rem,5.7vw,5rem)] font-medium leading-[0.98] tracking-[-0.04em] text-pine-900">
              Welcome to John McPherson Dental,{" "}
              <span className="italic text-copper-600">
                your trusted Laramie dentist.
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-ink-500 sm:text-[18px]">
              Creating beautiful smiles for you and your family! Schedule your
              visit today and start seeing our team of excellent dental
              professionals.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild size="lg">
                <Link href="/appointments">
                  <CalendarDays aria-hidden="true" />
                  Request an appointment
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href={business.phoneHref}>
                  <Phone aria-hidden="true" />
                  {business.phone}
                </a>
              </Button>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-[12px] font-bold uppercase tracking-[0.12em] text-pine-900/65">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="size-4 text-copper-600" aria-hidden="true" />
                {business.insurance} provider
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin className="size-4 text-copper-600" aria-hidden="true" />
                Laramie, Wyoming
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock className="size-4 text-copper-600" aria-hidden="true" />
                Since 2004
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[520px] lg:mr-0">
            <div
              className="absolute -inset-4 rounded-t-[999px] rounded-b-[40px] border border-copper-500/25"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-t-[999px] rounded-b-[36px] bg-sage-100 shadow-[0_40px_100px_-45px_rgba(7,35,29,0.55)]">
              <Image
                src="/assets/images/people.jpg"
                alt="Smiles at John McPherson Dental"
                width={1280}
                height={1200}
                priority
                className="aspect-[5/6] size-full object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-pine-950/35 via-transparent to-transparent"
                aria-hidden="true"
              />
            </div>

            <div className="glass absolute -left-3 bottom-8 max-w-[220px] rounded-[20px] p-4 shadow-[0_20px_50px_-25px_rgba(7,35,29,0.45)] sm:-left-8">
              <div className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-copper-600">
                <Clock className="size-3.5" aria-hidden="true" />
                Office hours
              </div>
              <p className="mt-2 text-[13px] font-bold leading-snug text-pine-900">
                {business.hours}
              </p>
            </div>

            <div className="glass absolute -right-2 top-10 hidden rounded-[18px] px-4 py-3 shadow-[0_20px_50px_-25px_rgba(7,35,29,0.45)] sm:block">
              <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-copper-600">
                Serving Laramie
              </p>
              <p className="font-display text-2xl leading-tight text-pine-900">
                Since 2004
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-20 -mt-6 pb-4 sm:-mt-10">
        <div className="container-page">
          <Reveal>
            <div className="grid gap-6 rounded-[28px] border border-pine-900/10 bg-ivory-50/90 p-6 shadow-[0_28px_70px_-40px_rgba(7,35,29,0.45)] backdrop-blur-xl sm:grid-cols-2 sm:p-8 lg:grid-cols-4 lg:gap-4">
              {stats.map((stat) => (
                <Counter
                  key={stat.label}
                  value={stat.value}
                  suffix={stat.suffix}
                  label={stat.label}
                />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden py-20 sm:py-24">
        <div className="container-page grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <Reveal className="relative">
            <div className="relative ml-6 aspect-[4/5] max-w-[480px] overflow-hidden rounded-[32px] bg-sage-100 shadow-[0_30px_80px_-42px_rgba(7,35,29,0.5)] sm:ml-10">
              <Image
                src="/assets/images/HappyOlderCouple2.jpg"
                alt="A smiling couple"
                width={1800}
                height={842}
                className="size-full object-cover"
              />
            </div>
            <div className="absolute -left-2 bottom-10 w-[45%] max-w-[210px] overflow-hidden rounded-[24px] border-4 border-ivory-50 bg-sage-100 shadow-[0_24px_60px_-30px_rgba(7,35,29,0.5)] sm:-left-4">
              <Image
                src="/assets/images/cuteKid.jpg"
                alt="A smiling child"
                width={1800}
                height={738}
                className="aspect-[4/3] size-full object-cover"
              />
            </div>
            <div className="glass absolute -right-2 top-6 rounded-full px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.14em] text-pine-900 shadow-lg">
              <span className="mr-2 inline-block size-1.5 rounded-full bg-copper-500" />
              Since 2004
            </div>
          </Reveal>

          <div>
            <SectionHeading
              eyebrow="Join our dental family"
              title={
                <>
                  A hometown dentist who knows{" "}
                  <span className="italic text-copper-600">your name.</span>
                </>
              }
              body="Welcome to your hometown Laramie Wyoming dentist. John McPherson has been practicing in Laramie since 2004, and the quality, expertise, and professionalism of the office is well known in town. If you long for a dentist and crew that can put you at ease, you have come to the right place!"
            />

            <Stagger className="mt-8 grid gap-4 sm:grid-cols-2">
              {values.map((value) => {
                const Icon = valueIcons[value.icon];
                return (
                  <StaggerItem key={value.title}>
                    <div className="flex h-full items-start gap-3 rounded-2xl border border-pine-900/10 bg-white/60 p-4">
                      <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-sage-100 text-pine-800">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-[13px] font-bold leading-snug text-pine-900">
                          {value.title}
                        </p>
                        <p className="mt-1 text-[12.5px] leading-relaxed text-ink-500">
                          {value.body}
                        </p>
                      </div>
                    </div>
                  </StaggerItem>
                );
              })}
            </Stagger>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild>
                <Link href="/our-team">
                  Meet your team
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="ghost">
                <Link href="/about">About the practice</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="mesh-soft relative overflow-hidden border-y border-pine-900/8 py-20 sm:py-24">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Dental services"
              title={
                <>
                  Care for every stage of{" "}
                  <span className="italic text-copper-600">your smile.</span>
                </>
              }
              body="We provide personalized care and several dental treatment options with your comfort in mind."
            />
            <Button asChild variant="outline" className="shrink-0">
              <Link href="/services">
                All services
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </Button>
          </div>

          <Stagger className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredServices.map((service) => (
              <StaggerItem key={service.slug} className="h-full">
                <ServiceCard service={service} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="mesh-dark grain relative overflow-hidden py-20 sm:py-24">
        <div className="container-page grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal className="relative order-2 lg:order-1">
            <div className="relative overflow-hidden rounded-[32px] border border-white/10">
              <Image
                src="/assets/images/HappyOlderCouple2.jpg"
                alt="A smiling couple"
                width={1800}
                height={842}
                className="aspect-[5/4] size-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-pine-950/50 to-transparent" aria-hidden="true" />
            </div>
            <div className="absolute -bottom-5 -right-3 max-w-[210px] rounded-[20px] border border-white/15 bg-pine-900/85 p-4 backdrop-blur-md sm:-right-6">
              <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-sage-300">
                Cosmetic dentistry
              </p>
              <p className="mt-1 font-display text-2xl leading-tight text-ivory-50">
                Free consultation
              </p>
            </div>
          </Reveal>

          <div className="order-1 lg:order-2">
            <p className="mb-4 flex items-center gap-3 text-[11px] font-extrabold uppercase tracking-[0.24em] text-sage-300">
              <span className="inline-block size-1.5 rounded-full bg-copper-500" />
              Smile makeover
            </p>
            <h2 className="text-balance font-display text-[clamp(2rem,4.2vw,3.4rem)] font-medium leading-[1.04] tracking-[-0.03em] text-ivory-50">
              A confident smile is closer than you think.
            </h2>
            <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-ivory-100/70">
              Yes! We do several procedures that can help with your smile,
              including whitening, crowns and veneers. You can get a free Smile
              Makeover consultation and talk through the options that are right
              for you.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Free Smile Makeover consultation",
                "Whitening, crowns and veneers",
                "Treatment options that fit your goals",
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
                <Link href="/services/smile-makeover">
                  Explore smile makeover
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-white/20 text-ivory-50 hover:border-white/40 hover:bg-white/10"
              >
                <Link href="/services">See all treatments</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-20 sm:py-24">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Testimonials"
              title={
                <>
                  Real words from{" "}
                  <span className="italic text-copper-600">real patients.</span>
                </>
              }
              body="Join our dental family and see why patients in Laramie trust John McPherson Dental with their smiles."
            />
            <Button asChild variant="outline" className="shrink-0">
              <Link href="/testimonials">
                More testimonials
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
          <div className="mt-10">
            <TestimonialCarousel tone="light" />
          </div>
        </div>
      </section>

      <section className="mesh-soft relative overflow-hidden border-y border-pine-900/8 py-20 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Our office"
            title={
              <>
                Thoughtful technology.{" "}
                <span className="italic text-copper-600">A calmer visit.</span>
              </>
            }
            body="Warm colors and Wyoming decor make our office a welcoming place for you and your family."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {officeFeatures.map((feature, index) => (
              <Reveal key={feature.title} delay={index * 0.08}>
                <Link
                  href="/our-office"
                  className="group block h-full overflow-hidden rounded-[26px] border border-pine-900/10 bg-white/70 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_28px_60px_-34px_rgba(7,35,29,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-500 focus-visible:ring-offset-4"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={feature.image}
                      alt={feature.alt}
                      width={feature.width}
                      height={feature.height}
                      className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                    <span className="absolute left-4 top-4 inline-flex items-center rounded-full bg-ivory-50/90 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.16em] text-pine-900 backdrop-blur-sm">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-2xl leading-tight text-pine-900">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-ink-500">
                      {feature.body}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-copper-600">
                      Read more
                      <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-20 sm:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Frequently asked questions"
              title={
                <>
                  Answers before{" "}
                  <span className="italic text-copper-600">your visit.</span>
                </>
              }
              body="Do you have questions about our processes? Or about procedures? Maybe you have questions about home care or care of children. We have gathered the questions we hear most."
            />
            <div className="mt-8 rounded-[26px] border border-pine-900/10 bg-white/70 px-6">
              <FaqAccordion items={faqs} />
            </div>
          </div>

          <Reveal>
            <Card className="sticky top-28 overflow-hidden border-pine-900/10 bg-pine-900 text-ivory-50">
              <div className="relative p-7 sm:p-8">
                <div
                  className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full bg-copper-500/20 blur-2xl"
                  aria-hidden="true"
                />
                <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-sage-300">
                  Still curious?
                </p>
                <h3 className="mt-3 font-display text-3xl leading-tight">
                  Ask us anything.
                </h3>
                <p className="mt-3 text-[14px] leading-relaxed text-ivory-100/70">
                  If we do not answer your question here, send us an email or
                  call the office. We are happy to help.
                </p>
                <div className="mt-6 space-y-3">
                  <a
                    href={`mailto:${business.email}`}
                    className="flex items-center gap-3 rounded-2xl border border-white/12 bg-white/5 p-3.5 text-[13px] font-semibold transition-colors hover:border-white/25 hover:bg-white/10"
                  >
                    <Mail className="size-4 text-copper-500" aria-hidden="true" />
                    {business.email}
                  </a>
                  <a
                    href={business.phoneHref}
                    className="flex items-center gap-3 rounded-2xl border border-white/12 bg-white/5 p-3.5 text-[13px] font-semibold transition-colors hover:border-white/25 hover:bg-white/10"
                  >
                    <Phone className="size-4 text-copper-500" aria-hidden="true" />
                    {business.phone}
                  </a>
                  <div className="flex items-start gap-3 rounded-2xl border border-white/12 bg-white/5 p-3.5 text-[13px] text-ivory-100/70">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-copper-500" aria-hidden="true" />
                    <span>
                      {business.address}
                      <br />
                      {business.city}
                    </span>
                  </div>
                </div>
                <Button asChild variant="copper" className="mt-6 w-full">
                  <Link href="/contact-us">
                    Send a message
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </Card>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
