"use client";

import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { ArrowRight, Building2, CalendarCheck, Gift, Leaf, PawPrint, Phone, Scissors, Search, Shovel, SprayCan, Sprout, Tag, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Mascot } from "@/components/mascot/Mascot";
import { AccordionItem } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { QuoteButton } from "@/components/ui/QuoteButton";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SplitText } from "@/components/ui/SplitText";
import { scoopPlans, serviceHref, site } from "@/lib/content";
import { highlightPattern } from "@/lib/faq-search";
import type { FaqCategoryId, FaqSectionData } from "@/lib/faqs";
import { cn } from "@/lib/utils";
import { useFaq } from "./FaqProvider";

const icons: Record<FaqCategoryId, LucideIcon> = {
  general: PawPrint,
  pricing: Tag,
  "poop-scooping": Shovel,
  "artificial-turf-cleaning": Sprout,
  "lawn-care": Scissors,
  "yard-cleanup": Leaf,
  "disinfecting-deodorizing": SprayCan,
  commercial: Building2,
  scheduling: CalendarCheck,
  referrals: Gift,
};

/** Space kept above a section when jumping to it (room for the sticky header and topic bar). */
const jumpOffset = () => (window.matchMedia("(min-width: 1024px)").matches ? 110 : 140);

/** Topic list: a sticky sidebar on desktop, a sticky swipeable bar on phones and tablets. */
function TopicNav({ active }: { active: string }) {
  const { sections, searching, results, scrollTo } = useFaq();
  const list = useRef<HTMLUListElement>(null);
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const [lifted, setLifted] = useState(false);

  // The site header slides away when scrolling down; the topic bar moves up to take its place.
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    if (Math.abs(y - prev) >= 4) setLifted(y > prev && y > 280);
  });

  // Keep the active topic visible in the swipeable bar.
  useEffect(() => {
    const ul = list.current;
    const pill = ul?.querySelector<HTMLElement>("[aria-current]");
    if (ul && pill && ul.scrollWidth > ul.clientWidth) ul.scrollTo({ left: pill.offsetLeft - 56, behavior: reduce ? "auto" : "smooth" });
  }, [active, reduce]);

  const counts = new Map(results.sections.map((s) => [s.id, s.items.length]));
  const jump = (e: React.MouseEvent, id: string, focus: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    window.history.replaceState(null, "", `#${id}`);
    scrollTo(el, id === "faq-search" ? 100 : jumpOffset());
    document.getElementById(focus)?.focus({ preventScroll: true });
  };

  return (
    <nav
      aria-label="FAQ topics"
      className={cn(
        "sticky z-40 -mx-2 mb-10 transition-[top] duration-500 ease-out-expo sm:mx-0 lg:top-28 lg:mb-0 lg:self-start",
        lifted ? "top-3" : "top-20",
      )}
    >
      <ul
        ref={list}
        className="no-scrollbar relative flex gap-1 overflow-x-auto rounded-full border border-white/12 bg-ink p-1.5 shadow-[0_12px_32px_-12px_rgb(0_0_0/0.8)] lg:flex-col lg:rounded-[1.75rem] lg:bg-ink-800 lg:p-2.5"
      >
        <li className="lg:hidden">
          <a href="#faq-search" onClick={(e) => jump(e, "faq-search", "faq-q")} aria-label="Back to search" className="grid size-11 place-items-center rounded-full bg-white/10 text-sun">
            <Search className="size-5" aria-hidden />
          </a>
        </li>
        {sections.map((s) => {
          const Icon = icons[s.id];
          const n = searching ? (counts.get(s.id) ?? 0) : s.items.length;
          const current = active === s.id && n > 0;
          const className = cn(
            "group relative flex min-h-11 items-center gap-2.5 rounded-full px-3.5 font-display font-bold whitespace-nowrap transition-colors duration-300 lg:rounded-2xl",
            current ? "text-ink" : "text-white hover:text-sun",
          );
          const inner = (
            <>
              {current && <motion.span layoutId="faq-topic" className="absolute inset-0 rounded-[inherit] bg-sun" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
              <Icon className="relative size-[1.15rem] shrink-0 transition-transform duration-300 group-hover:-rotate-12" strokeWidth={2.3} aria-hidden />
              <span className="relative lg:hidden">{s.short}</span>
              <span className="relative hidden whitespace-normal leading-tight lg:inline">{s.title}</span>
              <span className={cn("relative ml-auto text-sm tabular-nums", current ? "text-ink/80" : "text-white/60", !searching && "max-lg:hidden")} aria-hidden>
                {n}
              </span>
            </>
          );
          return (
            <li key={s.id} className={n === 0 ? "max-lg:hidden" : undefined}>
              {n > 0 ? (
                <a href={`#faq-${s.id}`} aria-current={current ? "true" : undefined} onClick={(e) => jump(e, `faq-${s.id}`, `faq-h-${s.id}`)} className={className}>
                  {inner}
                </a>
              ) : (
                <span className={cn(className, "pointer-events-none opacity-40")}>{inner}</span>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** Scooping plan prices at a glance (from scoopPlans in lib/content.ts). */
function PlanStrip() {
  return (
    <ul className="mb-4 grid grid-cols-2 gap-3 xl:grid-cols-4">
      {Object.entries(scoopPlans).map(([key, p]) => (
        <li key={key}>
          <Link
            href={`${serviceHref("poop-scooping")}#pricing`}
            className="border-hard group flex h-full flex-col gap-1 rounded-3xl bg-ink-800 p-4 text-white transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-sun md:p-5"
          >
            <span className="text-sm font-semibold text-white/75">{p.cadence}</span>
            <span className="font-display text-lg leading-tight font-extrabold">{p.name}</span>
            <span className="font-display text-xl font-extrabold text-sun">{p.price}</span>
            {key !== "oneTime" && <span className="mt-auto pt-1 text-sm text-white/85">First scoop free</span>}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function Topic({ s, pattern }: { s: FaqSectionData; pattern: RegExp | null }) {
  const { isOpen, toggle, searching } = useFaq();
  const Icon = icons[s.id];
  const hId = `faq-h-${s.id}`;
  const items = s.items.map((f) => (
    <AccordionItem key={f.id} id={`q-${f.id}`} item={f} isOpen={isOpen(f.id)} onToggle={() => toggle(f.id)} highlight={pattern} />
  ));
  return (
    <section id={`faq-${s.id}`} aria-labelledby={hId} className="scroll-mt-36 lg:scroll-mt-28">
      <div className="mb-6 flex flex-col gap-3">
        <div className="flex items-center gap-3.5">
          <span aria-hidden className="grid size-12 shrink-0 place-items-center rounded-2xl bg-sun text-ink md:size-14">
            <Icon className="size-6 md:size-7" strokeWidth={2.2} />
          </span>
          <div id={hId} tabIndex={-1} className="outline-none">
            {searching ? <h2 className="text-3xl font-extrabold md:text-4xl">{s.title}</h2> : <SplitText as="h2" lines={[s.title]} className="text-3xl font-extrabold md:text-5xl" />}
          </div>
        </div>
        {s.link && (
          <Link href={s.link.href} className="group flex items-center gap-2 self-start font-display font-bold text-white underline decoration-sun decoration-[3px] underline-offset-[6px]">
            {s.link.label} <ArrowRight className="size-4 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
        )}
      </div>
      {s.id === "pricing" && <PlanStrip />}
      {searching ? (
        <div className="flex flex-col gap-3">
          {items.map((el) => (
            <motion.div key={el.key} layout="position" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}>
              {el}
            </motion.div>
          ))}
        </div>
      ) : (
        <Reveal y={24}>
          <div className="flex flex-col gap-3">{items}</div>
        </Reveal>
      )}
    </section>
  );
}

function NoResults() {
  const { query, setQuery } = useFaq();
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="border-hard flex flex-col items-start gap-6 rounded-[2rem] bg-ink-800 p-6 sm:flex-row sm:items-center md:p-10"
    >
      <Mascot pose="sniffing" className="h-32 sm:h-44" sizes="9rem" aria-hidden />
      <div className="flex min-w-0 flex-col items-start gap-4">
        <h2 className="text-3xl font-extrabold break-words md:text-4xl">We couldn&apos;t sniff that one out.</h2>
        <p className="text-lg text-white/80">
          Nothing matches “{query.trim()}”. Try a simpler word like “turf” or “pricing”, or ask us directly. We&apos;re happy to help.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button href={site.phoneHref} variant="sun" icon={<Phone className="size-4" aria-hidden />}>
            Call or Text {site.phone}
          </Button>
          <Button href="/contact" variant="outline">
            Contact Paw N Scoop
          </Button>
          <Button variant="outline" onClick={() => setQuery("")}>
            Show All Questions
          </Button>
        </div>
      </div>
    </motion.div>
  );
}

/** Topic navigation plus every question, or the search results while a search is active. */
export function FaqBrowser() {
  const { results, searching, query, openOnly } = useFaq();
  const [active, setActive] = useState<string>("general");
  const pattern = searching ? highlightPattern(query) : null;
  const shown = results.sections.map((s) => s.id).join();

  // Highlight the topic currently on screen.
  useEffect(() => {
    setActive(shown.split(",")[0]);
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id.replace("faq-", ""))), { rootMargin: "-25% 0px -65% 0px" });
    shown.split(",").forEach((id) => {
      const el = document.getElementById(`faq-${id}`);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [shown]);

  // Links to a single question (/faq#q-turf-cost) open it.
  useEffect(() => {
    const open = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (id.startsWith("q-") && document.getElementById(id)) openOnly(id.slice(2));
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, [openOnly]);

  return (
    <Section theme="white" aria-label="Questions by topic" className="pt-4 pb-16 md:pt-6 md:pb-24">
      <div className="container-x lg:grid lg:grid-cols-[17.5rem_minmax(0,1fr)] lg:gap-14">
        <TopicNav active={active} />
        <div className={cn("flex min-h-[50vh] flex-col", searching ? "gap-10" : "gap-16 md:gap-20")}>
          {results.total === 0 ? <NoResults /> : results.sections.map((s) => <Topic key={`${searching}-${s.id}`} s={s} pattern={pattern} />)}
          {searching && results.total > 0 && (
            <p className="flex flex-wrap items-center gap-4 text-lg text-white/80">
              Didn&apos;t find your answer?
              <QuoteButton variant="sun">Get My Free Quote</QuoteButton>
              <Link href="/contact" className="font-bold text-white underline decoration-sun decoration-[3px] underline-offset-[6px]">
                Contact Paw N Scoop
              </Link>
            </p>
          )}
        </div>
      </div>
    </Section>
  );
}
