"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";

import { Button } from "@/components/ui/button";
import { testimonials } from "@/lib/content";
import { cn } from "@/lib/utils";

export function TestimonialCarousel({
  tone = "dark",
  autoPlay = true,
  className,
}: {
  tone?: "dark" | "light";
  autoPlay?: boolean;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = testimonials.length;
  const current = useMemo(() => testimonials[index], [index]);

  useEffect(() => {
    if (!autoPlay || paused || reduce) return;
    const timer = window.setInterval(() => {
      setIndex((value) => (value + 1) % count);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [autoPlay, paused, reduce, count]);

  const go = (direction: 1 | -1) => {
    setIndex((value) => (value + direction + count) % count);
  };

  return (
    <div
      className={cn(
        "relative",
        tone === "dark" ? "text-ivory-50" : "text-pine-900",
        className,
      )}
      role="region"
      aria-roledescription="carousel"
      aria-label="Patient testimonials"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          go(-1);
        }
        if (event.key === "ArrowRight") {
          event.preventDefault();
          go(1);
        }
      }}
      tabIndex={0}
    >
      <div
        className={cn(
          "relative overflow-hidden rounded-[28px] border p-7 sm:p-10 lg:p-12",
          tone === "dark"
            ? "border-white/10 bg-white/[0.04]"
            : "border-pine-900/10 bg-white/75",
        )}
      >
        <Quote
          className={cn(
            "mb-6 size-9",
            tone === "dark" ? "text-copper-500" : "text-copper-500",
          )}
          aria-hidden="true"
        />
        <div className="min-h-[180px] sm:min-h-[160px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.figure
              key={current.name}
              initial={reduce ? false : { opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduce ? undefined : { opacity: 0, x: -16 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <blockquote>
                <p
                  className={cn(
                    "text-balance font-display text-[clamp(1.35rem,2.6vw,2rem)] leading-[1.28] tracking-[-0.02em]",
                    tone === "dark" ? "text-ivory-50" : "text-pine-900",
                  )}
                >
                  “{current.quote}”
                </p>
              </blockquote>
              <figcaption
                className={cn(
                  "mt-7 flex items-center gap-3 text-[12px] font-bold uppercase tracking-[0.18em]",
                  tone === "dark" ? "text-sage-300" : "text-copper-600",
                )}
              >
                <span
                  className={cn(
                    "inline-block h-px w-8",
                    tone === "dark" ? "bg-copper-500" : "bg-copper-500/60",
                  )}
                  aria-hidden="true"
                />
                {current.name}
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-1.5" role="tablist" aria-label="Choose a testimonial">
            {testimonials.map((testimonial, dotIndex) => (
              <button
                key={testimonial.name}
                type="button"
                role="tab"
                aria-selected={dotIndex === index}
                aria-label={`Testimonial from ${testimonial.name}`}
                onClick={() => setIndex(dotIndex)}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-500 focus-visible:ring-offset-2",
                  dotIndex === index
                    ? "w-8 bg-copper-500"
                    : tone === "dark"
                      ? "w-3 bg-white/25 hover:bg-white/40"
                      : "w-3 bg-pine-900/20 hover:bg-pine-900/35",
                  tone === "dark"
                    ? "focus-visible:ring-offset-pine-950"
                    : "focus-visible:ring-offset-ivory-50",
                )}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => go(-1)}
              aria-label="Previous testimonial"
              className={cn(
                tone === "dark" &&
                  "border-white/15 text-ivory-50 hover:border-white/30 hover:bg-white/10",
              )}
            >
              <ArrowLeft aria-hidden="true" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => go(1)}
              aria-label="Next testimonial"
              className={cn(
                tone === "dark" &&
                  "border-white/15 text-ivory-50 hover:border-white/30 hover:bg-white/10",
              )}
            >
              <ArrowRight aria-hidden="true" />
            </Button>
          </div>
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        Showing testimonial {index + 1} of {count}, from {current.name}.
      </p>
    </div>
  );
}
