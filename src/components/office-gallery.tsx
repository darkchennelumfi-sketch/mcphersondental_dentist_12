"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Expand } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { officeFeatures } from "@/lib/content";

export function OfficeGallery() {
  const [index, setIndex] = useState<number | null>(null);
  const open = index !== null;
  const current = index !== null ? officeFeatures[index] : officeFeatures[0];

  const move = (direction: 1 | -1) => {
    setIndex((value) => {
      if (value === null) return 0;
      return (value + direction + officeFeatures.length) % officeFeatures.length;
    });
  };

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-3">
        {officeFeatures.map((feature, featureIndex) => (
          <button
            key={feature.title}
            type="button"
            onClick={() => setIndex(featureIndex)}
            className="group relative aspect-[4/3] overflow-hidden rounded-[24px] border border-pine-900/10 bg-sage-100 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-500 focus-visible:ring-offset-4 focus-visible:ring-offset-ivory-50"
            aria-label={`Open larger photo: ${feature.alt}`}
          >
            <Image
              src={feature.image}
              alt={feature.alt}
              width={feature.width}
              height={feature.height}
              className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-pine-950/70 via-pine-950/10 to-transparent" aria-hidden="true" />
            <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
              <span className="text-[13px] font-bold text-ivory-50">{feature.title}</span>
              <span className="inline-flex size-8 items-center justify-center rounded-full bg-white/15 text-ivory-50 backdrop-blur-sm transition-colors group-hover:bg-copper-500">
                <Expand className="size-4" aria-hidden="true" />
              </span>
            </span>
          </button>
        ))}
      </div>

      <Dialog open={open} onOpenChange={(next) => setIndex(next ? (index ?? 0) : null)}>
        <DialogContent className="max-w-5xl gap-0 overflow-hidden p-0 sm:p-0">
          <div className="relative aspect-[4/3] w-full bg-pine-950">
            <Image
              src={current.image}
              alt={current.alt}
              width={current.width}
              height={current.height}
              className="size-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-pine-950/85 to-transparent p-5 pt-16 sm:p-7">
              <DialogTitle className="text-ivory-50">{current.title}</DialogTitle>
              <DialogDescription className="mt-1 max-w-2xl text-ivory-100/75">
                {current.body}
              </DialogDescription>
            </div>
            <div className="absolute right-4 top-4 flex gap-2">
              <Button
                type="button"
                size="icon"
                variant="outline"
                onClick={() => move(-1)}
                aria-label="Previous photo"
                className="border-white/20 bg-pine-950/40 text-ivory-50 backdrop-blur-sm hover:border-white/40 hover:bg-pine-950/60"
              >
                <ArrowLeft aria-hidden="true" />
              </Button>
              <Button
                type="button"
                size="icon"
                variant="outline"
                onClick={() => move(1)}
                aria-label="Next photo"
                className="border-white/20 bg-pine-950/40 text-ivory-50 backdrop-blur-sm hover:border-white/40 hover:bg-pine-950/60"
              >
                <ArrowRight aria-hidden="true" />
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
