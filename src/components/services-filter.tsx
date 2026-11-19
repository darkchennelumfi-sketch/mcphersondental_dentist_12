"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";

import { ServiceCard } from "@/components/service-card";
import { services, type ServiceCategory } from "@/lib/content";
import { cn } from "@/lib/utils";

const categories: ("All" | ServiceCategory)[] = [
  "All",
  "Preventive",
  "Restorative",
  "Cosmetic",
  "Orthodontics",
];

export function ServicesFilter() {
  const [active, setActive] = useState<(typeof categories)[number]>("All");

  const filtered = useMemo(
    () =>
      active === "All"
        ? services
        : services.filter((service) => service.category === active),
    [active],
  );

  return (
    <div>
      <div
        className="mb-8 flex flex-wrap items-center gap-2"
        role="group"
        aria-label="Filter services by category"
      >
        {categories.map((category) => {
          const selected = active === category;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={selected}
              onClick={() => setActive(category)}
              className={cn(
                "rounded-full border px-4 py-2 text-[12px] font-bold uppercase tracking-[0.12em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-500 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory-50",
                selected
                  ? "border-pine-900 bg-pine-900 text-ivory-50"
                  : "border-pine-900/15 bg-white/60 text-pine-900/70 hover:border-pine-900/30 hover:text-pine-900",
              )}
            >
              {category}
            </button>
          );
        })}
        <span className="ml-auto text-[12px] font-semibold text-ink-500" aria-live="polite">
          {filtered.length} {filtered.length === 1 ? "service" : "services"}
        </span>
      </div>

      <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((service) => (
          <motion.div
            layout
            key={service.slug}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <ServiceCard service={service} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
