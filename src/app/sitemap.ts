import type { MetadataRoute } from "next";

import { services } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://johnrmcphersondds.com";
  const staticRoutes = [
    "",
    "/about",
    "/our-team",
    "/our-office",
    "/services",
    "/new-patients",
    "/testimonials",
    "/education",
    "/contact-us",
    "/faq",
    "/appointments",
    "/insurance",
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${base}${route}`,
      lastModified: new Date(),
      changeFrequency: route === "" ? ("weekly" as const) : ("monthly" as const),
      priority: route === "" ? 1 : 0.7,
    })),
    ...services.map((service) => ({
      url: `${base}/services/${service.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
