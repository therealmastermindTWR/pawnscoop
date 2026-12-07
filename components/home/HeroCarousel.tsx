"use client";

import { animate, motion, useAnimationFrame, useMotionValue, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, Pause, Play, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Mascot } from "@/components/mascot/Mascot";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { heroTiles, serviceHref, services, site, stats, type HeroTile } from "@/lib/content";
import { cn } from "@/lib/utils";

const TILE = "relative block aspect-[4/5] w-[210px] shrink-0 overflow-hidden rounded-[1.6rem] sm:w-[250px] lg:w-[270px]";

function TileInner({ tile, hidden }: { tile: HeroTile; hidden?: boolean }) {
  const tab = hidden ? -1 : undefined;
  if (tile.kind === "photo") {
    return (
      <div className={TILE}>
        <Image src={tile.src} alt={hidden ? "" : tile.alt} fill sizes="270px" className="object-cover" draggable={false} />
        {tile.tag && (
          <span className={cn("absolute bottom-3 left-3 rounded-full px-3 py-1 font-display text-sm font-bold", tile.tag === "After" ? "bg-sun text-ink" : "bg-ink text-white")}>
            {tile.tag}
          </span>
        )}
      </div>
    );
  }
  if (tile.kind === "mascot") {
    return (
      <div className={cn(TILE, "flex items-end justify-center bg-sun")}>
        <Mascot pose="waving" className="w-[88%]" sizes="270px" aria-hidden />
      </div>
    );
  }
  if (tile.kind === "logo") {
    return (
      <div className={cn(TILE, "flex items-center justify-center bg-white p-6")}>
        <Image src="/logo.webp" alt={hidden ? "" : "Paw N Scoop logo"} width={1251} height={1100} sizes="270px" className="h-auto w-full" draggable={false} />
      </div>
    );
  }
  if (tile.kind === "reviews") {
    return (
      <a href={site.googleProfileUrl} target="_blank" rel="noopener noreferrer" tabIndex={tab} className={cn(TILE, "flex flex-col justify-between bg-white p-6 text-ink")}>
        <span className="flex gap-1 text-tangerine" aria-hidden>
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="size-6 fill-current" />
          ))}
        </span>
        <span>
          <span className="block font-display text-7xl leading-none font-extrabold">{stats.rating.toFixed(1)}</span>
          <span className="mt-2 block font-display text-xl font-bold">{stats.reviewCount} five-star Google reviews</span>
        </span>
        <span className="text-sm font-semibold underline decoration-tangerine decoration-2 underline-offset-4">Read our reviews ↗</span>
      </a>
    );
  }
  const s = services.find((x) => x.slug === tile.slug)!;
  return (
    <Link href={serviceHref(s.slug)} tabIndex={tab} className={cn(TILE, "group flex flex-col justify-between bg-ink-700 p-6 text-white ring-1 ring-white/10")}>
      <span className="grid size-16 place-items-center rounded-2xl bg-sun text-ink transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
        <ServiceIcon name={s.icon} className="size-8" strokeWidth={2.2} />
      </span>
      <span>
        <span className="block font-display text-2xl leading-tight font-extrabold">{s.name}</span>
        <span className="mt-2 block text-sm text-white/70">{s.summary}</span>
      </span>
      <span className="text-sm font-semibold text-sun">Learn more →</span>
    </Link>
  );
}

/** Auto-scrolling, draggable strip of photos and branded tiles under the hero. */
export function HeroCarousel() {
  const reduce = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const drag = useRef<{ startX: number; startVal: number; moved: boolean } | null>(null);
  const half = useRef(0);

  useEffect(() => {
    const measure = () => {
      const kids = trackRef.current?.children;
      if (kids && kids.length > heroTiles.length) {
        half.current = (kids[heroTiles.length] as HTMLElement).offsetLeft - (kids[0] as HTMLElement).offsetLeft;
      }
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const wrapX = (v: number) => {
    const h = half.current || 1;
    return ((((v % h) + h) % h) - h) % h;
  };

  useAnimationFrame((_, delta) => {
    if (reduce || paused || hovered || drag.current) return;
    x.set(wrapX(x.get() - (delta / 1000) * 40));
  });

  const step = (dir: 1 | -1) => {
    const tile = trackRef.current?.firstElementChild as HTMLElement | null;
    const w = (tile?.offsetWidth ?? 270) + 20;
    const from = x.get();
    animate(from, from - dir * w, { type: "spring", stiffness: 200, damping: 28, onUpdate: (v) => x.set(wrapX(v)) });
  };

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    drag.current = { startX: e.clientX, startVal: x.get(), moved: false };
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.startX;
    if (Math.abs(dx) > 4 && !drag.current.moved) {
      drag.current.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    if (drag.current.moved) x.set(wrapX(drag.current.startVal + dx));
  };
  const onUp = () => {
    // Swallow the click that ends a drag so tiles don't open by accident.
    if (drag.current?.moved) {
      const stop = (ev: MouseEvent) => {
        ev.preventDefault();
        ev.stopPropagation();
      };
      window.addEventListener("click", stop, { capture: true, once: true });
      setTimeout(() => window.removeEventListener("click", stop, { capture: true }), 0);
    }
    drag.current = null;
  };

  const arrow =
    "absolute top-1/2 z-10 hidden size-12 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-ink/70 text-white backdrop-blur transition-colors hover:bg-sun hover:text-ink sm:grid";

  return (
    <div className="relative" role="region" aria-roledescription="carousel" aria-label="Paw N Scoop photos and services">
      <div
        className="cursor-grab touch-pan-y overflow-hidden py-2 active:cursor-grabbing"
        onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
        onPointerLeave={() => {
          setHovered(false);
          onUp();
        }}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        <motion.div ref={trackRef} style={{ x }} className="flex w-max gap-5 px-4">
          {[...heroTiles, ...heroTiles].map((t, i) => {
            const dup = i >= heroTiles.length;
            return (
              <div key={i} aria-hidden={dup || undefined} className="rounded-[2rem] bg-white/[0.06] p-1.5 ring-1 ring-white/10 select-none">
                <TileInner tile={t} hidden={dup} />
              </div>
            );
          })}
        </motion.div>
      </div>

      <button type="button" onClick={() => step(-1)} aria-label="Previous" className={cn(arrow, "left-4")}>
        <ChevronLeft className="size-5" aria-hidden />
      </button>
      <button type="button" onClick={() => step(1)} aria-label="Next" className={cn(arrow, "right-4")}>
        <ChevronRight className="size-5" aria-hidden />
      </button>
      {!reduce && (
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          aria-label={paused ? "Play carousel" : "Pause carousel"}
          className="absolute right-4 -bottom-12 grid size-9 place-items-center rounded-full border border-white/20 text-white/80 transition-colors hover:bg-white/10"
        >
          {paused ? <Play className="size-4" aria-hidden /> : <Pause className="size-4" aria-hidden />}
        </button>
      )}
    </div>
  );
}
