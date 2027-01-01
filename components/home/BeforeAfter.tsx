"use client";

import { animate, AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type PointerEvent } from "react";
import { QuoteButton } from "@/components/ui/QuoteButton";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services, serviceHref, site, transformations, type Transformation, type TransformationCategory } from "@/lib/content";
import { cn } from "@/lib/utils";

/**
 * Before/after comparison slider. Drag or click anywhere on the photo (pointer events, because iOS only drags a
 * native range by its thumb); a visually hidden range input handles arrow keys and screen readers.
 */
type SliderItem = Extract<Transformation, { before: unknown }>;
type CompositeItem = Extract<Transformation, { composite: unknown }>;

/** A ready-made side-by-side before/after image (labels already in the photo). */
export function CompositeCard({ item }: { item: CompositeItem }) {
  return (
    <figure className="flex flex-col gap-3">
      <div className="border-hard relative aspect-square w-full overflow-hidden rounded-[2rem] bg-white shadow-hard-lg">
        <Image src={item.composite.src} alt={item.composite.alt} fill sizes="(min-width: 1024px) 32vw, (min-width: 640px) 46vw, 92vw" className="object-cover" />
      </div>
      <figcaption className="flex items-center justify-between gap-3 text-sm">
        <span className="font-semibold">{item.title}</span>
        <span className="rounded-full bg-sun px-2.5 py-0.5 text-xs font-bold text-ink">{item.category}</span>
      </figcaption>
    </figure>
  );
}

export function BeforeAfterSlider({ item, hint = true }: { item: SliderItem; hint?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [pos, setPos] = useState(50);
  const touched = useRef(false);
  const dragging = useRef(false);

  const moveTo = (e: PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    touched.current = true;
    setPos(Math.min(100, Math.max(0, ((e.clientX - box.left) / box.width) * 100)));
  };

  // One-time "peek" hint when the slider scrolls into view.
  useEffect(() => {
    if (!hint || !inView || reduce) return;
    const controls = animate(50, [50, 18, 82, 50], {
      duration: 2.4,
      ease: "easeInOut",
      onUpdate: (v) => {
        if (!touched.current) setPos(v);
      },
    });
    return () => controls.stop();
  }, [hint, inView, reduce]);

  return (
    <figure className="flex flex-col gap-3">
      <div ref={ref} className="border-hard relative aspect-[3/4] w-full overflow-hidden rounded-[2rem] bg-ink shadow-hard-lg select-none">
        {/* after = base layer */}
        <Image src={item.after.src} alt={item.after.alt} fill sizes="(min-width: 1024px) 40vw, 92vw" className="object-cover" />
        {/* before = clipped top layer (left side) */}
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <Image src={item.before.src} alt={item.before.alt} fill sizes="(min-width: 1024px) 40vw, 92vw" className="object-cover" />
        </div>

        <span className="border-hard absolute top-4 left-4 rounded-full bg-ink px-3 py-1 font-display text-sm font-bold text-white" aria-hidden>
          Before
        </span>
        <span className="border-hard absolute top-4 right-4 rounded-full bg-sun px-3 py-1 font-display text-sm font-bold text-ink" aria-hidden>
          After
        </span>

        <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={Math.round(pos)}
          onChange={(e) => {
            touched.current = true;
            setPos(Number(e.target.value));
          }}
          aria-label={`Compare before and after: ${item.title}`}
          aria-valuetext={`${Math.round(pos)}% before`}
          className="peer pointer-events-none absolute inset-0 h-full w-full appearance-none opacity-0"
        />
        {/* drag surface: sideways drags move the slider, vertical swipes still scroll the page */}
        <div
          data-cursor="Drag"
          className="absolute inset-0 z-20 cursor-ew-resize touch-pan-y"
          aria-hidden
          onPointerDown={(e) => {
            if (e.button !== 0) return;
            dragging.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            // A touch may be the start of a page scroll, so wait for a sideways move or a tap.
            if (e.pointerType === "mouse") moveTo(e);
          }}
          onPointerMove={(e) => dragging.current && moveTo(e)}
          onPointerUp={(e) => {
            if (dragging.current) moveTo(e);
            dragging.current = false;
          }}
          onPointerCancel={() => (dragging.current = false)}
        />

        {/* divider + handle */}
        <div
          className="pointer-events-none absolute inset-y-0 z-10 w-1 -translate-x-1/2 bg-white shadow-[0_0_0_2px_#111] peer-focus-visible:*:ring-4"
          style={{ left: `${pos}%` }}
          aria-hidden
        >
          {/* the button stays fully visible at both ends */}
          <span
            style={{ transform: `translate(${-pos}%, -50%)` }}
            className="border-hard absolute top-1/2 left-1/2 flex size-14 items-center justify-center rounded-full bg-tangerine text-ink shadow-hard-sm ring-sun ring-offset-2 ring-offset-ink">
            <ChevronLeft className="size-5" strokeWidth={3} />
            <ChevronRight className="size-5" strokeWidth={3} />
          </span>
        </div>
      </div>
      <figcaption className="flex items-center justify-between gap-3 text-sm">
        <span className="font-semibold">{item.title}</span>
        <span className="rounded-full bg-sun px-2.5 py-0.5 text-xs font-bold text-ink">{item.category}</span>
      </figcaption>
    </figure>
  );
}

type Props = {
  /** Only show transformations for this category (used on service pages). */
  category?: TransformationCategory;
  title?: string[];
  sub?: string;
  /** Every project as a slider, with captions and service links (homepage). */
  showAll?: boolean;
};

const toSlider = (t: Transformation): SliderItem | null =>
  "before" in t ? t : t.slider ? { category: t.category, title: t.title, caption: t.caption, ...t.slider } : null;

function ServiceLink({ category }: { category: TransformationCategory }) {
  const s = services.find((x) => x.galleryCategory === category);
  if (!s) return null;
  return (
    <Link href={serviceHref(s.slug)} className="group flex items-center gap-1.5 self-start text-sm font-bold text-sun underline decoration-sun/50 underline-offset-4 hover:decoration-sun">
      {s.name} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
    </Link>
  );
}

/**
 * Before & After transformations gallery. Renders nothing if there are no real photos
 * for the requested category, so visitors never see empty placeholders.
 */
export function BeforeAfter({ category, title = ["See the", "Paw N Scoop difference."], sub = "Real El Paso yards, before and after Paw N Scoop.", showAll }: Props) {
  // General pages show only the interactive sliders; the side-by-side photos live on their service pages.
  const pool = useMemo(
    () => (showAll ? transformations.map(toSlider).filter((t) => t !== null) : category ? transformations.filter((t) => t.category === category) : transformations.filter((t) => !("composite" in t))),
    [category, showAll],
  );
  const categories = useMemo(() => Array.from(new Set(pool.map((t) => t.category))), [pool]);
  const [active, setActive] = useState<TransformationCategory | "All">("All");
  if (!pool.length) return null;

  const shown = active === "All" ? pool : pool.filter((t) => t.category === active);
  const single = shown.length === 1;

  return (
    <Section theme="black" id="before-after" aria-labelledby="ba-title" className="overflow-hidden py-24 md:py-36">
      <div className="container-x">
        <div className={cn("grid items-center gap-12 lg:gap-20", single && "lg:grid-cols-[1fr_1.1fr]")}>
          <div className="flex flex-col items-start gap-7">
            <SectionHeading
              id="ba-title"
              eyebrow="Before & after"
              title={title}
              sub={sub}
            />
            {categories.length > 1 && (
              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter transformations by service">
                {(["All", ...categories] as const).map((c) => (
                  <button
                    key={c}
                    type="button"
                    aria-pressed={active === c}
                    onClick={() => setActive(c)}
                    className={cn(
                      "rounded-full border-2 px-4 py-2 font-display text-sm font-bold transition-colors",
                      active === c ? "border-sun bg-sun text-ink" : "border-white/30 text-white hover:border-sun",
                    )}
                  >
                    {c}
                  </button>
                ))}
              </div>
            )}
            <Reveal delay={0.2}>
              <p className="font-display text-2xl font-extrabold text-sun md:text-3xl">{site.tagline}</p>
            </Reveal>
            <Reveal delay={0.3}>
              <QuoteButton size="lg" magnetic>
                Get My Free Quote
              </QuoteButton>
            </Reveal>
          </div>

          <AnimatePresence mode="popLayout">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={cn(single ? "mx-auto w-full max-w-xl" : cn("grid items-start gap-x-5 gap-y-10 sm:grid-cols-2 lg:col-span-full", shown.length > 3 ? "lg:grid-cols-4" : "lg:grid-cols-3"))}
            >
              {shown.map((t) =>
                "composite" in t ? (
                  <CompositeCard key={t.title} item={t} />
                ) : showAll ? (
                  <div key={t.title} className="flex flex-col gap-2">
                    <BeforeAfterSlider item={t} />
                    {t.caption && <p className="text-sm text-white/70">{t.caption}</p>}
                    <ServiceLink category={t.category} />
                  </div>
                ) : (
                  <BeforeAfterSlider key={t.title} item={t} hint={single} />
                ),
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
}
