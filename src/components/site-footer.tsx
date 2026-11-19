import Link from "next/link";
import {
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";

import { Logo } from "@/components/logo";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
} from "@/components/social-icons";
import { business, services } from "@/lib/content";

const exploreLinks = [
  { label: "About the practice", href: "/about" },
  { label: "Our team", href: "/our-team" },
  { label: "Our office", href: "/our-office" },
  { label: "New patients", href: "/new-patients" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Education", href: "/education" },
];

const visitLinks = [
  { label: "Contact us", href: "/contact-us" },
  { label: "Request an appointment", href: "/appointments" },
  { label: "Insurance & billing", href: "/insurance" },
  { label: "Frequently asked questions", href: "/faq" },
];

export function SiteFooter() {
  return (
    <footer className="mesh-dark grain relative overflow-hidden text-ivory-100">
      <div
        className="pointer-events-none absolute -right-40 -top-40 size-[520px] rounded-full border border-white/8"
        aria-hidden="true"
      />
      <div className="container-page relative py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.35fr_0.75fr_0.95fr_1fr]">
          <div className="max-w-sm">
            <Logo tone="dark" />
            <p className="mt-6 text-[14px] leading-relaxed text-ivory-100/65">
              Your hometown Laramie, Wyoming dentist. Practicing in Laramie
              since 2004, with personalized care and treatment options built
              around you.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-sage-300">
              <ShieldCheck className="size-4 text-copper-500" aria-hidden="true" />
              {business.insurance} provider
            </div>
            <div className="mt-6 flex items-center gap-2">
              <a
                href={business.social.facebook}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="John McPherson Dental on Facebook"
                className="inline-flex size-10 items-center justify-center rounded-full border border-white/12 text-ivory-100/70 transition-colors hover:border-copper-500/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-500"
              >
                <FacebookIcon className="size-4" />
              </a>
              <a
                href={business.social.instagram}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="John McPherson Dental on Instagram"
                className="inline-flex size-10 items-center justify-center rounded-full border border-white/12 text-ivory-100/70 transition-colors hover:border-copper-500/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-500"
              >
                <InstagramIcon className="size-4" />
              </a>
              <a
                href={business.social.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="John McPherson Dental on LinkedIn"
                className="inline-flex size-10 items-center justify-center rounded-full border border-white/12 text-ivory-100/70 transition-colors hover:border-copper-500/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-500"
              >
                <LinkedInIcon className="size-4" />
              </a>
            </div>
          </div>

          <FooterColumn title="Explore" links={exploreLinks} />

          <nav aria-label="Services">
            <h2 className="mb-5 text-[11px] font-extrabold uppercase tracking-[0.22em] text-sage-300">
              Services
            </h2>
            <ul className="space-y-2.5">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-[13.5px] leading-snug text-ivory-100/65 transition-colors hover:text-white"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="mb-5 text-[11px] font-extrabold uppercase tracking-[0.22em] text-sage-300">
              Visit us
            </h2>
            <ul className="space-y-4 text-[13.5px] text-ivory-100/70">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-copper-500" aria-hidden="true" />
                <a
                  href={business.mapUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="transition-colors hover:text-white"
                >
                  {business.address}
                  <br />
                  {business.city}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 size-4 shrink-0 text-copper-500" aria-hidden="true" />
                <span>{business.hours}</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-copper-500" aria-hidden="true" />
                <a
                  href={business.phoneHref}
                  className="transition-colors hover:text-white"
                >
                  {business.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-copper-500" aria-hidden="true" />
                <a
                  href={`mailto:${business.email}`}
                  className="break-all transition-colors hover:text-white"
                >
                  {business.email}
                </a>
              </li>
            </ul>
            <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5">
              {visitLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-1 text-[13.5px] text-ivory-100/65 transition-colors hover:text-white"
                  >
                    {link.label}
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-6 text-[12px] text-ivory-100/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} McPherson Dental. All rights reserved.</p>
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>Laramie, Wyoming</span>
            <span className="size-1 rounded-full bg-copper-500" aria-hidden="true" />
            <span>{business.tagline}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <nav aria-label={title}>
      <h2 className="mb-5 text-[11px] font-extrabold uppercase tracking-[0.22em] text-sage-300">
        {title}
      </h2>
      <ul className="space-y-2.5">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-[13.5px] leading-snug text-ivory-100/65 transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
