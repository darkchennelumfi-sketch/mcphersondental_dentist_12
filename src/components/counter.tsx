"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";

export function Counter({
  value,
  suffix = "",
  label,
}: {
  value: number;
  suffix?: string;
  label: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView || reduce) return;

    let frame = 0;
    const started = performance.now();
    const duration = 1200;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - started) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(value * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduce, value]);

  return (
    <div className="flex flex-col gap-1">
      <span
        ref={ref}
        className="font-display text-[clamp(2rem,3.6vw,2.9rem)] leading-none tracking-[-0.03em] text-pine-900"
        aria-label={`${value}${suffix}`}
      >
        <span aria-hidden="true">
          {display}
          {suffix}
        </span>
      </span>
      <span className="text-[12px] font-semibold uppercase leading-snug tracking-[0.12em] text-ink-500">
        {label}
      </span>
    </div>
  );
}
