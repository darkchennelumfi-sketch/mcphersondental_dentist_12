"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Clock,
  Mail,
  MapPin,
  Menu,
  Phone,
} from "lucide-react";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { business, navigation } from "@/lib/content";
import { cn } from "@/lib/utils";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="bg-pine-950 text-ivory-100/80">
        <div className="container-page flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-2.5 text-[11px] font-semibold tracking-[0.08em]">
          <p className="flex items-center gap-2">
            <span className="inline-block size-1.5 rounded-full bg-copper-500" />
            {business.tagline}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a
              href={`mailto:${business.email}`}
              className="hidden items-center gap-1.5 transition-colors hover:text-white sm:flex"
            >
              <Mail className="size-3.5" aria-hidden="true" />
              {business.email}
            </a>
            <span className="hidden items-center gap-1.5 md:flex">
              <Clock className="size-3.5" aria-hidden="true" />
              {business.hours}
            </span>
            <a
              href={business.phoneHref}
              className="flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <Phone className="size-3.5" aria-hidden="true" />
              {business.phone}
            </a>
          </div>
        </div>
      </div>

      <header
        className={cn(
          "sticky top-0 z-40 border-b transition-[background-color,box-shadow,border-color] duration-300",
          scrolled
            ? "border-pine-900/10 bg-ivory-50/85 shadow-[0_18px_40px_-30px_rgba(7,35,29,0.45)] backdrop-blur-xl"
            : "border-transparent bg-ivory-50/70 backdrop-blur-md",
        )}
      >
        <div className="container-page flex h-[74px] items-center justify-between gap-4">
          <Logo className="shrink-0" />

          <nav aria-label="Main navigation" className="hidden lg:block">
            <ul className="flex items-center gap-0.5">
              {navigation.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href} className="group relative">
                    <Link
                      href={item.href}
                      className={cn(
                        "inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-[13px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-500",
                        active
                          ? "bg-sage-100 text-pine-900"
                          : "text-pine-900/70 hover:bg-pine-900/[0.04] hover:text-pine-900",
                      )}
                      aria-current={active ? "page" : undefined}
                    >
                      {item.label}
                      {item.children ? (
                        <ChevronDown
                          className="size-3.5 text-copper-600 transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180"
                          aria-hidden="true"
                        />
                      ) : null}
                    </Link>

                    {item.children ? (
                      <div className="invisible absolute left-0 top-full z-50 pt-3 opacity-0 transition-[opacity,visibility] duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                        <div className="w-[290px] rounded-[20px] border border-pine-900/10 bg-ivory-50/95 p-2 shadow-[0_30px_70px_-30px_rgba(7,35,29,0.45)] backdrop-blur-xl">
                          <ul>
                            {item.children.map((child) => (
                              <li key={child.href}>
                                <Link
                                  href={child.href}
                                  className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-[13px] font-semibold text-pine-900/75 transition-colors hover:bg-sage-100 hover:text-pine-900 focus-visible:bg-sage-100 focus-visible:outline-none"
                                >
                                  {child.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Button asChild className="hidden sm:inline-flex" size="sm">
              <Link href="/appointments">Request appointment</Link>
            </Button>

            <Dialog
              open={open}
              onOpenChange={(next) => setOpenPath(next ? pathname : null)}
            >
              <DialogTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="lg:hidden"
                  aria-label="Open menu"
                >
                  <Menu className="size-5" aria-hidden="true" />
                </Button>
              </DialogTrigger>
              <DialogContent className="left-auto right-0 top-0 h-dvh w-full max-w-[400px] translate-x-0 translate-y-0 overflow-y-auto rounded-none border-0 p-0 sm:p-0">
                <div className="flex min-h-full flex-col bg-ivory-50">
                  <div className="flex items-center justify-between border-b border-pine-900/10 px-6 py-5">
                    <DialogTitle className="sr-only">Site menu</DialogTitle>
                    <DialogDescription className="sr-only">
                      Navigate to pages across John McPherson Dental.
                    </DialogDescription>
                    <Logo />
                  </div>

                  <nav aria-label="Mobile navigation" className="flex-1 px-4 py-5">
                    <ul className="space-y-1">
                      {navigation.map((item) => (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            className={cn(
                              "flex items-center justify-between rounded-xl px-4 py-3 text-[15px] font-bold transition-colors",
                              isActive(pathname, item.href)
                                ? "bg-sage-100 text-pine-900"
                                : "text-pine-900/80 hover:bg-white",
                            )}
                          >
                            {item.label}
                          </Link>
                          {item.children ? (
                            <ul className="mb-2 ml-3 border-l border-pine-900/10 pl-3">
                              {item.children
                                .filter((child) => child.href !== item.href)
                                .map((child) => (
                                  <li key={child.href}>
                                    <Link
                                      href={child.href}
                                      className="block rounded-lg px-3 py-2 text-[13px] font-semibold text-ink-500 transition-colors hover:bg-white hover:text-pine-900"
                                    >
                                      {child.label}
                                    </Link>
                                  </li>
                                ))}
                            </ul>
                          ) : null}
                        </li>
                      ))}
                    </ul>
                  </nav>

                  <div className="space-y-3 border-t border-pine-900/10 px-5 py-5">
                    <Button asChild className="w-full">
                      <Link href="/appointments">Request appointment</Link>
                    </Button>
                    <a
                      href={business.phoneHref}
                      className="flex items-center justify-center gap-2 rounded-full border border-pine-900/15 px-5 py-3 text-[13px] font-bold text-pine-900"
                    >
                      <Phone className="size-4" aria-hidden="true" />
                      {business.phone}
                    </a>
                    <div className="flex items-start gap-2 px-2 pt-1 text-[12px] leading-relaxed text-ink-500">
                      <MapPin className="mt-0.5 size-4 shrink-0 text-copper-600" aria-hidden="true" />
                      <span>
                        {business.address}, {business.city}
                        <br />
                        {business.hours}
                      </span>
                    </div>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </header>
    </>
  );
}
