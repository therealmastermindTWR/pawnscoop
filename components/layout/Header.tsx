"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { ChevronDown, Phone } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { GoogleIcon, socialIcons } from "@/components/ui/Icons";
import { Logo } from "@/components/ui/Logo";
import { QuoteButton } from "@/components/ui/QuoteButton";
import { locations, nav, site } from "@/lib/content";
import { cn } from "@/lib/utils";
import { MobileMenu } from "./MobileMenu";

type DropItem = { label: string; href: string; blurb?: string };

function Dropdown({ label, items, footer }: { label: string; items: DropItem[]; footer?: DropItem }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);
  const pathname = usePathname();
  const id = `dd-${label.toLowerCase().replace(/\s+/g, "-")}`;

  useEffect(() => setOpen(false), [pathname]);

  return (
    <li
      ref={ref}
      className="relative"
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setOpen(false);
          ref.current?.querySelector("button")?.focus();
        }
      }}
      onBlur={(e) => {
        if (!ref.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className={cn(
          "flex items-center gap-1 rounded-full px-3 py-2 font-semibold transition-colors hover:text-sun",
          (open || items.some((i) => pathname.startsWith(i.href.split("#")[0]) && i.href.split("#")[0] !== "/")) && "text-sun",
        )}
      >
        {label}
        <ChevronDown className={cn("size-4 transition-transform duration-300", open && "rotate-180")} aria-hidden />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            id={id}
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 420, damping: 30 }}
            className="absolute top-full left-0 origin-top-left pt-3"
          >
            <ul className="border-hard w-72 rounded-3xl bg-white p-2 text-ink shadow-hard">
              {items.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="group flex flex-col rounded-2xl px-4 py-3 transition-colors hover:bg-sun-100 focus-visible:bg-sun-100">
                    <span className="font-display text-lg font-bold tracking-tight">{item.label}</span>
                    {item.blurb && <span className="text-sm text-charcoal">{item.blurb}</span>}
                  </Link>
                </li>
              ))}
              {footer && (
                <li className="mt-1 border-t-2 border-dashed border-ink/15 pt-1">
                  <Link href={footer.href} className="flex items-center justify-between rounded-2xl px-4 py-3 font-semibold text-ink hover:bg-sun">
                    {footer.label} <span aria-hidden>→</span>
                  </Link>
                </li>
              )}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

export function Header() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const pathname = usePathname();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    if (Math.abs(y - prev) < 4) return;
    setHidden(y > prev && y > 280);
  });

  const locationItems = locations.slice(0, 6).map((l) => ({ label: l.city, href: `/locations#${l.slug}` }));

  return (
    <>
      <motion.header
        className="sticky top-0 z-[60]"
        animate={{ y: hidden && !menuOpen ? "-120%" : "0%" }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className={cn("transition-[padding] duration-500 ease-out-expo", scrolled ? "px-2 pt-2 sm:px-4 sm:pt-3" : "px-0 pt-0")}>
          <div
            className={cn(
              "mx-auto flex items-center justify-between gap-3 text-white transition-all duration-500 ease-out-expo",
              scrolled
                ? "h-16 max-w-[1400px] rounded-full border border-white/10 bg-ink/90 px-3 shadow-[0_12px_32px_-12px_rgb(0_0_0/0.6)] backdrop-blur-xl"
                : "h-20 max-w-[1440px] border border-transparent bg-ink px-4 sm:px-6 lg:px-10",
            )}
          >
            {/* Logo on a white card that hangs below the bar at the top of the page (like a badge) */}
            <div
              className={cn(
                "relative z-10 shrink-0 bg-white shadow-[0_10px_30px_-10px_rgb(0_0_0/0.6)] transition-all duration-500 ease-out-expo",
                scrolled ? "self-center rounded-full p-1" : "self-start rounded-b-[1.75rem] px-2.5 pt-2 pb-2.5 sm:px-3 sm:pb-3",
              )}
            >
              <Logo priority className={cn("transition-[height] duration-500", scrolled ? "h-11" : "h-[4.5rem] sm:h-24")} />
            </div>

            <nav aria-label="Main" className="hidden lg:block">
              <ul className="flex items-center text-[15px]">
                <Dropdown label="Services" items={[...nav.services, nav.commercial]} footer={{ label: "All services", href: "/services" }} />
                <Dropdown label="Service Areas" items={locationItems} footer={{ label: "All service areas", href: "/locations" }} />
                {nav.main.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      aria-current={pathname === l.href ? "page" : undefined}
                      className="rounded-full px-3 py-2 font-semibold whitespace-nowrap transition-colors hover:text-sun aria-[current=page]:text-sun"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex items-center gap-2">
              <a
                href={site.googleReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Review us on Google (opens in a new tab)"
                className="hidden size-10 place-items-center rounded-full border-2 border-white/25 text-sun transition-colors hover:border-sun hover:bg-white/10 sm:grid"
              >
                <GoogleIcon className="size-[1.1rem]" />
              </a>
              {site.social.map((s) => {
                const Icon = socialIcons[s.icon];
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Paw N Scoop on ${s.label} (opens in a new tab)`}
                    className="hidden size-10 place-items-center rounded-full border-2 border-white/25 text-sun transition-colors hover:border-sun hover:bg-white/10 sm:grid"
                  >
                    <Icon className="size-[1.1rem]" />
                  </a>
                );
              })}
              <a
                href={site.phoneHref}
                className="hidden h-11 items-center gap-2 rounded-full border-2 border-white/25 px-4 font-display font-bold whitespace-nowrap transition-colors hover:border-sun hover:text-sun min-[1440px]:flex"
              >
                <Phone className="size-4 text-sun" aria-hidden />
                {site.phone}
              </a>
              <div className="hidden sm:block">
                <QuoteButton variant="sun" size={scrolled ? "sm" : "md"} className="animate-glow" magnetic>
                  <span className="xl:hidden">Book Now</span>
                  <span className="hidden xl:inline">Book an Appointment</span>
                </QuoteButton>
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-label="Open menu"
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                className="grid size-11 place-items-center rounded-full border-2 border-ink bg-sun lg:hidden"
              >
                <span className="flex w-5 flex-col gap-1.5" aria-hidden>
                  <span className="h-[2.5px] w-full rounded bg-ink" />
                  <span className="h-[2.5px] w-3/4 rounded bg-ink" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </motion.header>
      <MobileMenu open={menuOpen} onClose={closeMenu} />
    </>
  );
}
