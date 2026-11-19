import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { CtaBand } from "@/components/cta-band";
import { OfficeGallery } from "@/components/office-gallery";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { business, officeFeatures } from "@/lib/content";

export const metadata: Metadata = {
  title: "Our office",
  description:
    "Visit John McPherson Dental at 1255 N. 15th Street in Laramie, Wyoming. Comfortable design, modern technology, and full OSHA compliance.",
};

export default function OurOfficePage() {
  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About", href: "/about" },
          { label: "Our office" },
        ]}
        eyebrow="Our office"
        title="A welcoming place for your whole family"
        description="Warm colors and Wyoming decor make our office a welcoming place for you and your family. We pair that comfort with modern technology and a serious commitment to safety."
        actions={
          <>
            <Button asChild>
              <Link href="/appointments">Request an appointment</Link>
            </Button>
            <Button asChild variant="outline">
              <a href={business.mapUrl} target="_blank" rel="noreferrer noopener">
                Get directions
                <ArrowUpRight aria-hidden="true" />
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
        <div className="container-page">
          <SectionHeading
            eyebrow="Built around the visit"
            title={
              <>
                Considered spaces,{" "}
                <span className="italic text-copper-600">modern tools.</span>
              </>
            }
            body="From diagnosis to sterilization, the details are designed to make your visit comfortable and safe."
          />

          <div className="mt-12 space-y-8">
            {officeFeatures.map((feature, index) => (
              <Reveal key={feature.title} delay={index * 0.05}>
                <article className="grid overflow-hidden rounded-[30px] border border-pine-900/10 bg-white/70 lg:grid-cols-2">
                  <div
                    className={
                      index % 2 === 0
                        ? "relative min-h-[280px] lg:order-1"
                        : "relative min-h-[280px] lg:order-2"
                    }
                  >
                    <Image
                      src={feature.image}
                      alt={feature.alt}
                      width={feature.width}
                      height={feature.height}
                      className="absolute inset-0 size-full object-cover"
                    />
                  </div>
                  <div
                    className={
                      index % 2 === 0
                        ? "flex flex-col justify-center p-7 sm:p-10 lg:order-2"
                        : "flex flex-col justify-center p-7 sm:p-10 lg:order-1"
                    }
                  >
                    <div className="flex items-center gap-3">
                      <span className="inline-flex size-10 items-center justify-center rounded-xl bg-sage-100 text-pine-800">
                        {index === 0 ? (
                          <Sparkles className="size-5" aria-hidden="true" />
                        ) : index === 1 ? (
                          <MapPin className="size-5" aria-hidden="true" />
                        ) : (
                          <ShieldCheck className="size-5" aria-hidden="true" />
                        )}
                      </span>
                      <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-copper-600">
                        0{index + 1} — Office
                      </span>
                    </div>
                    <h2 className="mt-5 font-display text-[clamp(1.8rem,3.4vw,2.7rem)] leading-[1.08] tracking-[-0.03em] text-pine-900">
                      {feature.title}
                    </h2>
                    <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-ink-500">
                      {feature.body}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mesh-soft relative overflow-hidden border-y border-pine-900/8 py-20 sm:py-24">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Take a look"
              title={
                <>
                  A closer look at{" "}
                  <span className="italic text-copper-600">our space.</span>
                </>
              }
              body="Open any photo for a larger view. Use the arrow buttons to move through the office."
            />
            <Badge variant="outline" className="shrink-0">
              Office gallery
            </Badge>
          </div>
          <div className="mt-10">
            <OfficeGallery />
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-20 sm:py-24">
        <div className="container-page grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <div>
            <SectionHeading
              eyebrow="Visit us"
              title={
                <>
                  Find us in{" "}
                  <span className="italic text-copper-600">Laramie.</span>
                </>
              }
              body="We are open Mon-Fri, 8-12 and 1-5. Call ahead or request an appointment online."
            />
            <div className="mt-8 space-y-3">
              <a
                href={business.mapUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="flex items-start gap-3 rounded-2xl border border-pine-900/10 bg-white/70 p-4 transition-colors hover:border-pine-900/25"
              >
                <MapPin className="mt-0.5 size-5 shrink-0 text-copper-600" aria-hidden="true" />
                <span>
                  <span className="block text-[12px] font-extrabold uppercase tracking-[0.16em] text-copper-600">
                    Address
                  </span>
                  <span className="mt-1 block text-[14px] font-semibold text-pine-900">
                    {business.address}, {business.city}
                  </span>
                </span>
              </a>
              <div className="flex items-start gap-3 rounded-2xl border border-pine-900/10 bg-white/70 p-4">
                <Clock className="mt-0.5 size-5 shrink-0 text-copper-600" aria-hidden="true" />
                <span>
                  <span className="block text-[12px] font-extrabold uppercase tracking-[0.16em] text-copper-600">
                    Hours
                  </span>
                  <span className="mt-1 block text-[14px] font-semibold text-pine-900">
                    {business.hours}
                  </span>
                </span>
              </div>
              <a
                href={business.phoneHref}
                className="flex items-start gap-3 rounded-2xl border border-pine-900/10 bg-white/70 p-4 transition-colors hover:border-pine-900/25"
              >
                <Phone className="mt-0.5 size-5 shrink-0 text-copper-600" aria-hidden="true" />
                <span>
                  <span className="block text-[12px] font-extrabold uppercase tracking-[0.16em] text-copper-600">
                    Phone
                  </span>
                  <span className="mt-1 block text-[14px] font-semibold text-pine-900">
                    {business.phone}
                  </span>
                </span>
              </a>
              <a
                href={`mailto:${business.email}`}
                className="flex items-start gap-3 rounded-2xl border border-pine-900/10 bg-white/70 p-4 transition-colors hover:border-pine-900/25"
              >
                <Mail className="mt-0.5 size-5 shrink-0 text-copper-600" aria-hidden="true" />
                <span>
                  <span className="block text-[12px] font-extrabold uppercase tracking-[0.16em] text-copper-600">
                    Email
                  </span>
                  <span className="mt-1 block break-all text-[14px] font-semibold text-pine-900">
                    {business.email}
                  </span>
                </span>
              </a>
            </div>
          </div>

          <Reveal>
            <div className="relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-[32px] border border-pine-900/10 bg-sage-100 p-7 sm:p-9">
              <div className="hairline-grid absolute inset-0 opacity-70" aria-hidden="true" />
              <div
                className="absolute left-[18%] top-[22%] h-[2px] w-[64%] rotate-[18deg] bg-copper-500/40"
                aria-hidden="true"
              />
              <div
                className="absolute left-[30%] top-[58%] h-[2px] w-[48%] -rotate-[24deg] bg-pine-900/20"
                aria-hidden="true"
              />
              <div className="relative">
                <span className="inline-flex items-center gap-2 rounded-full bg-ivory-50/90 px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.16em] text-pine-900 backdrop-blur-sm">
                  <MapPin className="size-3.5 text-copper-600" aria-hidden="true" />
                  Laramie, Wyoming
                </span>
              </div>
              <div className="relative mx-auto flex size-20 items-center justify-center rounded-full border border-copper-500/30 bg-ivory-50 shadow-[0_18px_40px_-20px_rgba(7,35,29,0.5)]">
                <span className="absolute size-12 rounded-full bg-copper-500/15" aria-hidden="true" />
                <MapPin className="relative size-8 text-copper-600" aria-hidden="true" />
              </div>
              <div className="relative rounded-[22px] border border-pine-900/10 bg-ivory-50/95 p-5 backdrop-blur-sm">
                <p className="font-display text-2xl leading-tight text-pine-900">
                  {business.address}
                </p>
                <p className="mt-1 text-[13px] font-semibold text-ink-500">
                  {business.city}
                </p>
                <Button asChild variant="outline" size="sm" className="mt-4">
                  <a href={business.mapUrl} target="_blank" rel="noreferrer noopener">
                    Open in Google Maps
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
