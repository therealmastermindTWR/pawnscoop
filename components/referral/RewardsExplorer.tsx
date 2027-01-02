"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Crown, Gift, Minus, Plus } from "lucide-react";
import { useState } from "react";
import { referral } from "@/lib/content";
import { cn } from "@/lib/utils";

const max = referral.tiers.at(-1)!.count;

/** Look up the published reward for any referral number. Illustrative only: it never adds rewards together or shows a balance. */
export function RewardsExplorer() {
  const reduce = useReducedMotion();
  const [n, setN] = useState(1);
  const tier = referral.tiers.find((t) => t.count === n);
  const next = referral.tiers.find((t) => t.count > n);
  const top = n === max;
  const Icon = top ? Crown : Gift;
  const step = (d: number) => setN((v) => Math.min(max, Math.max(1, v + d)));
  const stepBtn = "grid size-12 shrink-0 place-items-center rounded-full border-2 border-sun text-sun transition-colors hover:bg-sun hover:text-ink disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-sun";

  return (
    <div className="border-hard mt-6 grid items-center gap-8 rounded-[2rem] bg-ink-800 p-6 text-white shadow-hard md:p-9 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
      <div className="flex flex-col gap-5">
        <div>
          <h3 className="text-2xl font-extrabold md:text-3xl">Rewards explorer</h3>
          <p className="mt-2 text-white/75">Pick a number to see the reward for that qualifying referral. This is only a guide, not your referral count.</p>
        </div>
        <label htmlFor="reward-n" className="font-display text-lg font-bold">
          Qualifying referral number <span className="text-sun tabular-nums">{n}</span>
        </label>
        <div className="flex items-center gap-4">
          <button type="button" onClick={() => step(-1)} disabled={n === 1} aria-label="One fewer referral" className={stepBtn}>
            <Minus className="size-5" aria-hidden />
          </button>
          <div className="relative flex-1">
            <input
              id="reward-n"
              type="range"
              min={1}
              max={max}
              value={n}
              onChange={(e) => setN(Number(e.target.value))}
              aria-valuetext={`Referral ${n}: ${tier?.reward ?? referral.betweenReward}`}
              className="h-12 w-full cursor-pointer accent-sun"
            />
            {/* milestone marks under the track */}
            <span aria-hidden className="pointer-events-none absolute inset-x-2 bottom-0 h-2">
              {referral.tiers.map((t) => (
                <span key={t.count} className={cn("absolute size-2 -translate-x-1/2 rotate-45 transition-colors", t.count <= n ? "bg-sun" : "bg-white/30")} style={{ left: `${((t.count - 1) / (max - 1)) * 100}%` }} />
              ))}
            </span>
          </div>
          <button type="button" onClick={() => step(1)} disabled={n === max} aria-label="One more referral" className={stepBtn}>
            <Plus className="size-5" aria-hidden />
          </button>
        </div>
      </div>

      <div aria-live="polite" className={cn("relative grid min-h-52 place-items-center overflow-hidden rounded-[1.5rem] p-6 text-center transition-colors duration-500", tier ? "bg-sun text-ink" : "border border-sun/40 bg-ink text-white")}>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={n}
            className="flex flex-col items-center gap-2.5"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -18 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className={cn("grid size-14 place-items-center rounded-2xl", tier ? "bg-ink text-sun" : "bg-sun text-ink")}>
              <Icon className="size-7" aria-hidden />
            </span>
            <span className="text-sm font-bold">{tier ? "Milestone reward" : "Between milestones"}</span>
            <span className="font-display text-2xl leading-tight font-extrabold md:text-3xl">{tier?.reward ?? referral.betweenReward}</span>
            <span className={cn("text-sm", tier ? "text-ink/80" : "text-white/75")}>{next ? `Next milestone at ${next.count} referrals: ${next.reward}` : "The top milestone in the program"}</span>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
