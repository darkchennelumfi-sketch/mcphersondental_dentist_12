import type { Metadata } from "next";
import localFont from "next/font/local";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { business } from "@/lib/content";
import "./globals.css";

const fraunces = localFont({
  src: "./fonts/fraunces-latin.woff2",
  variable: "--font-fraunces",
  weight: "300 700",
  display: "swap",
  fallback: ["Georgia", "Times New Roman", "serif"],
});

const manrope = localFont({
  src: "./fonts/manrope-latin.woff2",
  variable: "--font-manrope",
  weight: "300 800",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://johnrmcphersondds.com"),
  title: {
    default:
      "John McPherson Dental | Laramie Dentist | Family & Cosmetic Dentistry",
    template: "%s | John McPherson Dental",
  },
  description:
    "Looking for a trusted Laramie dentist? John McPherson Dental provides quality family and cosmetic dental care. Schedule your visit today!",
  applicationName: "John McPherson Dental",
  authors: [{ name: "John McPherson Dental" }],
  openGraph: {
    title:
      "John McPherson Dental | Laramie Dentist | Family & Cosmetic Dentistry",
    description:
      "Looking for a trusted Laramie dentist? John McPherson Dental provides quality family and cosmetic dental care. Schedule your visit today!",
    url: "https://johnrmcphersondds.com/",
    siteName: "John McPherson Dental",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "John McPherson Dental | Laramie Dentist | Family & Cosmetic Dentistry",
    description:
      "Looking for a trusted Laramie dentist? John McPherson Dental provides quality family and cosmetic dental care.",
  },
  icons: {
    icon: "/assets/images/cropped-tooth-270x270.png",
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: business.name,
  url: "https://johnrmcphersondds.com/",
  telephone: "+1-307-742-2328",
  email: business.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: business.address,
    addressLocality: "Laramie",
    addressRegion: "WY",
    addressCountry: "US",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "12:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "13:00",
      closes: "17:00",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${manrope.variable}`}>
      <body>
        <a
          href="#main-content"
          className="sr-only z-[100] rounded-full bg-pine-900 px-5 py-3 text-sm font-bold text-ivory-50 focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </body>
    </html>
  );
}
