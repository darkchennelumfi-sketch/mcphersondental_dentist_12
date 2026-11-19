import {
  AlignCenterHorizontal,
  CircleDot,
  CircleMinus,
  Crown,
  ScanLine,
  Smile,
  Sparkles,
  Sun,
  type LucideIcon,
} from "lucide-react";

import type { Service } from "@/lib/content";
import { cn } from "@/lib/utils";

const icons: Record<Service["icon"], LucideIcon> = {
  sparkles: Sparkles,
  scan: ScanLine,
  fill: CircleDot,
  extract: CircleMinus,
  crown: Crown,
  sun: Sun,
  smile: Smile,
  align: AlignCenterHorizontal,
};

export function ServiceIcon({
  icon,
  className,
}: {
  icon: Service["icon"];
  className?: string;
}) {
  const Icon = icons[icon];
  return <Icon className={cn("size-5", className)} aria-hidden="true" />;
}
