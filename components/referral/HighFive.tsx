import { PawIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";
import type { CSSProperties } from "react";
import { preload } from "react-dom";

/**
 * Two schnauzers trading a high five over a gift: the referral page hero.
 *
 * Each part is its own transparent layer in /public/images/high-five, cut from one illustration, placed by its
 * [left, top, width, height] in artwork pixels and moved by the CSS keyframes in globals.css (.hf-*). The resting
 * CSS (no animation) is the original artwork mid-high-five, which is also what reduced-motion visitors see.
 */
const W = 1114;
const H = 880;

type Box = [left: number, top: number, width: number, height: number];
type Part = { src: string; box: Box; /** Joint the part turns around, in artwork pixels. */ pivot?: [number, number]; className?: string };

const dogs: { side: "left" | "right"; parts: Part[] }[] = [
  {
    side: "left",
    // The arm comes first so its shoulder sits behind the chest fur.
    parts: [
      { src: "arm-left", box: [381, 313, 220, 257], pivot: [432, 514], className: "hf-arm" },
      { src: "dog-left", box: [40, 23, 462, 827] },
      { src: "ear-ll", box: [27, 123, 183, 220], pivot: [188, 150], className: "hf-ear" },
      { src: "ear-lr", box: [371, 83, 186, 191], pivot: [398, 134], className: "hf-ear hf-ear-far" },
      { src: "lid-left", box: [206, 194, 209, 102], className: "hf-lids" },
    ],
  },
  {
    side: "right",
    parts: [
      { src: "arm-right", box: [595, 316, 188, 257], pivot: [732, 518], className: "hf-arm" },
      { src: "dog-right", box: [653, 147, 441, 706] },
      { src: "ear-rl", box: [653, 147, 191, 180], pivot: [810, 188], className: "hf-ear hf-ear-far" },
      { src: "ear-rr", box: [928, 187, 166, 208], pivot: [952, 222], className: "hf-ear" },
      { src: "lid-right", box: [767, 248, 181, 105], className: "hf-lids" },
    ],
  },
];
const gift: Part = { src: "gift", box: [441, 581, 245, 276], className: "hf-gift" };

const pct = (n: number, of: number) => `${((n / of) * 100).toFixed(3)}%`;
const file = (src: string) => `/images/high-five/${src}.webp`;

function Layer({ src, box: [l, t, w, h], pivot, className }: Part) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- small pre-sized layers that must load together
    <img
      src={file(src)}
      alt=""
      width={w}
      height={h}
      draggable={false}
      className={cn("pointer-events-none absolute h-auto max-w-none select-none", className)}
      style={{ left: pct(l, W), top: pct(t, H), width: pct(w, W), ...(pivot && { transformOrigin: `${pct(pivot[0] - l, w)} ${pct(pivot[1] - t, h)}` }) }}
    />
  );
}

/** Loose confetti from the artwork: [left, top, turn, color]. */
const confetti: [number, number, number, string][] = [
  [48, 183, 35, "bg-sun"],
  [158, 78, 70, "bg-white"],
  [568, 57, 10, "bg-tangerine"],
  [698, 164, -25, "bg-sun"],
  [92, 435, 42, "bg-sun"],
  [1030, 499, -42, "bg-sun"],
];

/** Sparkles thrown from the point where the paws meet: direction (degrees) and distance (% of the artwork width). */
const sparks = Array.from({ length: 14 }, (_, i) => ({ a: -158 + i * 10.3, r: [15, 21, 12, 18][i % 4], kind: i % 3 }));

export function HighFive({ className, title }: { className?: string; title: string }) {
  for (const src of [...dogs.flatMap((d) => d.parts), gift].map((p) => p.src)) preload(file(src), { as: "image" });
  return (
    <div role="img" aria-label={title} className={cn("hf relative", className)} style={{ aspectRatio: `${W} / ${H}` }}>
      <span aria-hidden className="absolute inset-x-[4%] bottom-[-3%] h-[16%] rounded-[50%] bg-[radial-gradient(closest-side,rgb(255_176_20/0.34),rgb(255_176_20/0.1)_60%,transparent)]" />
      {confetti.map(([l, t, r, c], i) => (
        <span key={i} aria-hidden className={cn("mascot-confetti absolute h-[1.7%] w-[2.6%] rounded-[30%]", c)} style={{ left: pct(l, W), top: pct(t, H), rotate: `${r}deg`, animationDelay: `${i * -0.45}s` }} />
      ))}
      <PawIcon aria-hidden className="mascot-confetti absolute top-[11%] left-[77%] h-auto w-[5%] text-tangerine" />

      {/* thrown from behind the paws, so they never cross a face */}
      <span aria-hidden className="absolute top-[41%] left-[53.5%]">
        {sparks.map((s, i) => (
          <span
            key={i}
            className={cn("hf-spark absolute block", s.kind === 0 ? "text-sun" : s.kind === 1 ? "text-tangerine" : "text-white")}
            style={{ "--x": Math.cos((s.a * Math.PI) / 180).toFixed(3), "--y": Math.sin((s.a * Math.PI) / 180).toFixed(3), "--r": s.r } as CSSProperties}
          >
            {s.kind === 1 ? (
              <span className="block h-[1.3cqw] w-[2.8cqw] rounded-[30%] bg-current" />
            ) : (
              <svg viewBox="0 0 20 20" className="block w-[4.4cqw]" fill="currentColor">
                <path d="M10 0c.8 6.2 3 9 10 10-7 1-9.2 3.8-10 10-.8-6.2-3-9-10-10 7-1 9.2-3.8 10-10Z" />
              </svg>
            )}
          </span>
        ))}
      </span>

      {dogs.map((d) => (
        <div key={d.side} className={cn("hf-dog absolute inset-0", d.side === "right" && "hf-right")} style={{ transformOrigin: d.side === "left" ? "25% 95%" : "76% 95%" }}>
          <div className="hf-breathe absolute inset-0" style={{ transformOrigin: "50% 95%" }}>
            {d.parts.map((p) => (
              <Layer key={p.src} {...p} />
            ))}
          </div>
        </div>
      ))}
      <Layer {...gift} />

      {/* the moment of contact */}
      <svg aria-hidden viewBox="0 0 90 62" className="hf-rays absolute top-[26.3%] left-[49.2%] w-[8.1%] overflow-visible text-sun" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round">
        <path d="M5 24 24 56M45 4V47M85 24 66 56" />
      </svg>
    </div>
  );
}
