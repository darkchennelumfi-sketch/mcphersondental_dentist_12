import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, CalendarDays, Tag } from "lucide-react";

import { CtaBand } from "@/components/cta-band";
import { EducationSearch } from "@/components/education-search";
import { PageHero } from "@/components/page-hero";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { archives, blogCategories, business } from "@/lib/content";

export const metadata: Metadata = {
  title: "Dental education",
  description:
    "Dental education from John McPherson Dental in Laramie — answers about cleanings, brushing, gum disease, cosmetic dentistry, insurance, and children's visits.",
};

export default function EducationPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Education" },
        ]}
        eyebrow="Education"
        title="Dental education"
        description="Good dental care starts with good questions. Browse the answers our team shares most often, from home care to cosmetic dentistry and children’s visits."
        actions={
          <Button asChild variant="outline">
            <Link href="/contact-us">Ask us a question</Link>
          </Button>
        }
      />

      <section className="relative overflow-hidden py-16 sm:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_300px] lg:gap-14">
          <div>
            <EducationSearch />
          </div>

          <aside className="space-y-5">
            <div className="rounded-[24px] border border-pine-900/10 bg-white/70 p-6">
              <div className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.2em] text-copper-600">
                <CalendarDays className="size-3.5" aria-hidden="true" />
                Archives
              </div>
              <ul className="mt-4 space-y-2.5">
                {archives.map((archive) => (
                  <li key={archive}>
                    <Link
                      href="#archive"
                      className="text-[14px] font-semibold text-pine-900/75 transition-colors hover:text-copper-600"
                    >
                      {archive}
                    </Link>
                  </li>
                ))}
              </ul>
              <div id="archive" className="sr-only">
                Blog archives: {archives.join(", ")}.
              </div>
            </div>

            <div className="rounded-[24px] border border-pine-900/10 bg-white/70 p-6">
              <div className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.2em] text-copper-600">
                <Tag className="size-3.5" aria-hidden="true" />
                Categories
              </div>
              <ul className="mt-4 space-y-2.5">
                {blogCategories.map((category) => (
                  <li key={category}>
                    <Link
                      href="#categories"
                      className="text-[14px] font-semibold text-pine-900/75 transition-colors hover:text-copper-600"
                    >
                      {category}
                    </Link>
                  </li>
                ))}
              </ul>
              <div id="categories" className="sr-only">
                Blog categories: {blogCategories.join(", ")}.
              </div>
            </div>

            <div className="rounded-[24px] border border-pine-900/10 bg-pine-900 p-6 text-ivory-50">
              <BookOpen className="size-7 text-copper-500" aria-hidden="true" />
              <h2 className="mt-4 font-display text-2xl leading-tight">
                Have a question we have not answered?
              </h2>
              <p className="mt-2 text-[13.5px] leading-relaxed text-ivory-100/70">
                Send us a note and our team will get back to you.
              </p>
              <Button asChild variant="copper" className="mt-5 w-full">
                <Link href="/contact-us">
                  Contact us
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </aside>
        </div>
      </section>

      <section className="mesh-soft relative overflow-hidden border-y border-pine-900/8 py-16 sm:py-20">
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-6 rounded-[28px] border border-pine-900/10 bg-white/75 p-7 sm:p-9 lg:flex-row lg:items-center">
            <div>
              <Badge variant="outline">Preventive care</Badge>
              <h2 className="mt-3 font-display text-[clamp(1.8rem,3.2vw,2.7rem)] leading-[1.05] tracking-[-0.03em] text-pine-900">
                A healthy smile starts with regular care.
              </h2>
              <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ink-500">
                Visit the dentist at least twice a year, or more often if your
                dental hygienist deems it necessary. Call {business.phone} to
                schedule your next cleaning and exam.
              </p>
            </div>
            <Button asChild className="shrink-0">
              <Link href="/services/cleanings">
                Explore cleanings
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
