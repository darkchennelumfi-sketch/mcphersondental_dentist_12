import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  CalendarDays,
  Check,
  Clock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { CtaBand } from "@/components/cta-band";
import { FaqAccordion } from "@/components/faq-accordion";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { ServiceIcon } from "@/components/service-icon";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  business,
  getFaqs,
  getService,
  services,
} from "@/lib/content";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: "Service not found" };

  return {
    title: service.name,
    description: service.short,
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) {
    notFound();
  }

  const serviceFaqs = getFaqs(service.faqIds);
  const relatedServices = service.related
    .map((relatedSlug) => getService(relatedSlug))
    .filter((value): value is NonNullable<typeof value> => Boolean(value));

  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.name },
        ]}
        badge={service.category}
        eyebrow="Dental service"
        title={service.name}
        description={service.intro}
        actions={
          <>
            <Button asChild>
              <Link href="/appointments">
                <CalendarDays aria-hidden="true" />
                Request an appointment
              </Link>
            </Button>
            <Button asChild variant="outline">
              <a href={business.phoneHref}>
                <Phone aria-hidden="true" />
                {business.phone}
              </a>
            </Button>
          </>
        }
        aside={
          <div className="glass rounded-[28px] p-6 shadow-[0_30px_70px_-45px_rgba(7,35,29,0.5)] sm:p-8">
            <div className="flex items-center gap-3">
              <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-pine-900 text-ivory-50">
                <ServiceIcon icon={service.icon} />
              </span>
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-copper-600">
                  Care at a glance
                </p>
                <p className="font-display text-xl leading-tight text-pine-900">
                  {service.shortName}
                </p>
              </div>
            </div>
            <ul className="mt-6 space-y-3 text-[13.5px] text-ink-500">
              <li className="flex items-start gap-2.5">
                <ShieldCheck className="mt-0.5 size-4 shrink-0 text-copper-600" aria-hidden="true" />
                {business.insurance} provider
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 size-4 shrink-0 text-copper-600" aria-hidden="true" />
                {business.hours}
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-copper-600" aria-hidden="true" />
                {business.address}, {business.city}
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 size-4 shrink-0 text-copper-600" aria-hidden="true" />
                <span className="break-all">{business.email}</span>
              </li>
            </ul>
            <Button asChild variant="copper" className="mt-6 w-full">
              <Link href="/appointments">Book this service</Link>
            </Button>
          </div>
        }
      />

      <section className="relative overflow-hidden py-20 sm:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="What to know"
              title={
                <>
                  Care explained,{" "}
                  <span className="italic text-copper-600">simply.</span>
                </>
              }
              body="Here is what the team at John McPherson Dental wants you to know before your visit."
            />

            <ul className="mt-8 space-y-4">
              {service.details.map((detail) => (
                <li
                  key={detail}
                  className="flex items-start gap-3 rounded-2xl border border-pine-900/10 bg-white/70 p-4 text-[15px] leading-relaxed text-ink-500"
                >
                  <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-sage-100 text-pine-800">
                    <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {detail}
                </li>
              ))}
            </ul>

            {service.highlight ? (
              <section
                id={service.highlight.id}
                className="mt-10 scroll-mt-28 overflow-hidden rounded-[28px] bg-pine-900 p-7 text-ivory-50 sm:p-9"
              >
                <div className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.2em] text-sage-300">
                  <Sparkles className="size-3.5 text-copper-500" aria-hidden="true" />
                  Highlight
                </div>
                <h2 className="mt-3 font-display text-[clamp(1.8rem,3.2vw,2.6rem)] leading-[1.08] tracking-[-0.02em]">
                  {service.highlight.title}
                </h2>
                <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ivory-100/70">
                  {service.highlight.body}
                </p>
                <Button asChild variant="copper" className="mt-6">
                  <Link href="/appointments">
                    {service.highlight.cta ?? "Request an appointment"}
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
              </section>
            ) : null}

            <section className="mt-12">
              <h2 className="font-display text-3xl leading-tight tracking-[-0.02em] text-pine-900">
                Common questions
              </h2>
              <div className="mt-5 rounded-[26px] border border-pine-900/10 bg-white/70 px-6">
                <FaqAccordion items={serviceFaqs} />
              </div>
            </section>
          </div>

          <aside className="space-y-5">
            <div className="rounded-[26px] border border-pine-900/10 bg-white/70 p-6">
              <Badge variant="outline">{service.category}</Badge>
              <h2 className="mt-4 font-display text-2xl leading-tight text-pine-900">
                Ready when you are.
              </h2>
              <p className="mt-2 text-[14px] leading-relaxed text-ink-500">
                Request a visit and our team will follow up to confirm. Prefer to
                talk? Call the office at {business.phone}.
              </p>
              <div className="mt-5 space-y-2">
                <Button asChild className="w-full">
                  <Link href="/appointments">Request an appointment</Link>
                </Button>
                <Button asChild variant="outline" className="w-full">
                  <a href={business.phoneHref}>
                    <Phone aria-hidden="true" />
                    Call the office
                  </a>
                </Button>
              </div>
            </div>

            <div className="rounded-[26px] border border-pine-900/10 bg-sage-100/70 p-6">
              <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-copper-600">
                Good to know
              </p>
              <p className="mt-2 text-[14px] leading-relaxed text-pine-800">
                We are providers for {business.insurance}. If you have different
                insurance, we are happy to submit your bill to them.
              </p>
              <Link
                href="/insurance"
                className="mt-3 inline-flex items-center gap-1 text-[12px] font-extrabold uppercase tracking-[0.14em] text-copper-600 hover:text-copper-500"
              >
                Insurance details
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {relatedServices.length > 0 ? (
        <section className="mesh-soft relative overflow-hidden border-y border-pine-900/8 py-20 sm:py-24">
          <div className="container-page">
            <SectionHeading
              eyebrow="Related care"
              title={
                <>
                  You may also be{" "}
                  <span className="italic text-copper-600">interested in.</span>
                </>
              }
            />
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {relatedServices.map((related) => (
                <Reveal key={related.slug}>
                  <ServiceCard service={related} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <CtaBand />
    </>
  );
}
