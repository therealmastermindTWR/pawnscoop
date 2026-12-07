"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";

/** Waves the fly makes while crossing the band. */
const WAVES = 2;

/**
 * Decorative crowned fly that buzzes left → right across a thin band as the
 * page scrolls, leaving a dotted flight trail. Purely ornamental: hidden from
 * assistive tech, and parked mid-flight when reduced motion is preferred.
 */
export function FlyBy() {
  const band = useRef<HTMLDivElement>(null);
  const fly = useRef<HTMLDivElement>(null);
  const trail = useRef<SVGSVGElement>(null);
  const path = useRef<SVGPathElement>(null);

  useGSAP(
    () => {
      const el = band.current;
      const f = fly.current;
      const svg = trail.current;
      const p = path.current;
      if (!el || !f || !svg || !p) return;

      let W = 0;
      let H = 0;
      let fw = 0;
      let fh = 0;
      let amp = 0;

      // Fly centre for a given progress (0 → 1).
      const at = (t: number) => {
        const xc = -fw / 2 + t * (W + fw);
        const yc = H / 2 + amp * Math.sin(t * Math.PI * 2 * WAVES);
        return { xc, yc };
      };

      const measure = () => {
        W = el.clientWidth;
        H = el.clientHeight;
        fw = f.offsetWidth;
        fh = f.offsetHeight;
        amp = Math.min(22, H * 0.22);
        svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
        const pts: string[] = [];
        const steps = 120;
        for (let i = 0; i <= steps; i++) {
          const { xc, yc } = at(i / steps);
          pts.push(`${i ? "L" : "M"}${xc.toFixed(1)},${yc.toFixed(1)}`);
        }
        p.setAttribute("d", pts.join(" "));
      };

      const render = (t: number) => {
        const { xc, yc } = at(t);
        // Tilt with the slope of the wave so it banks up and down.
        const slope = Math.cos(t * Math.PI * 2 * WAVES);
        gsap.set(f, { x: xc - fw / 2, y: yc - fh / 2, rotation: -slope * 9, autoAlpha: 1 });
        // Reveal the trail up to just behind the fly's tail.
        const tail = Math.max(0, Math.min(W, xc - fw * 0.3));
        svg.style.clipPath = `inset(0 ${W - tail}px 0 0)`;
      };

      measure();
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const state = { t: 0 };
        render(0);
        const tween = gsap.to(state, {
          t: 1,
          ease: "none",
          onUpdate: () => render(state.t),
          scrollTrigger: {
            trigger: el,
            start: "top 95%",
            end: "bottom 10%",
            scrub: 0.6,
            onRefresh: () => {
              measure();
              render(state.t);
            },
          },
        });
        return () => tween.kill();
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        const park = () => {
          measure();
          render(0.72);
        };
        park();
        ScrollTrigger.addEventListener("refresh", park);
        return () => ScrollTrigger.removeEventListener("refresh", park);
      });
      return () => mm.revert();
    },
    { scope: band },
  );

  return (
    <div ref={band} aria-hidden className="pointer-events-none relative h-24 select-none overflow-hidden md:h-32">
      <svg ref={trail} className="absolute inset-0 size-full text-tangerine/70" preserveAspectRatio="none" fill="none">
        <path ref={path} stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeDasharray="0.1 12" />
      </svg>
      <div ref={fly} className="invisible absolute left-0 top-0 w-20 opacity-0 will-change-transform md:w-28">
        <div className="fly-buzz">
          <Image src="/images/fly.webp" alt="" width={520} height={340} sizes="112px" className="h-auto w-full drop-shadow-[0_6px_6px_rgba(17,17,17,0.18)]" />
        </div>
      </div>
    </div>
  );
}
