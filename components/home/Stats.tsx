"use client";

import { motion } from "motion/react";
import { CountUp } from "@/components/ui/CountUp";
import { PawIcon } from "@/components/ui/Icons";
import { staggerChild, staggerParent } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { aboutCounters } from "@/lib/content";

export function Stats() {
  return (
    <Section theme="yellow" aria-label="Paw N Scoop by the numbers" className="py-20 md:py-28">
      <motion.ul
        className="container-x grid grid-cols-2 gap-x-2 gap-y-12 lg:grid-cols-4 lg:gap-0"
        variants={staggerParent}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.4 }}
      >
        {aboutCounters.map((c, i) => (
          <motion.li key={c.label} variants={staggerChild} className="flex flex-col items-center gap-2 px-1 text-center sm:px-4 lg:border-l-[3px] lg:border-dashed lg:border-current/30 lg:first:border-l-0">
            <PawIcon className="size-8 text-tangerine-600" style={{ rotate: `${i * 20 - 20}deg` }} />
            <CountUp value={c.value} className="font-display text-[clamp(3.5rem,8vw,7rem)] leading-none font-extrabold tracking-tighter" />
            <p className="max-w-[14rem] font-display text-base font-bold sm:text-xl">{c.label}</p>
          </motion.li>
        ))}
      </motion.ul>
    </Section>
  );
}
