"use client";

import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { AreaMap, type MapArea } from "@/components/locations/AreaMap";
import { PawIcon } from "@/components/ui/Icons";
import { staggerChild, staggerParent } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/lib/content";
import { cn } from "@/lib/utils";

/** Homepage service areas: community links synced with the same paw-marker map /locations uses. */
export function Locations({
  areas,
  title = ["Serving El Paso", "& El Paso County."],
  sub = `We serve ${site.serviceArea}. Tap your community for details.`,
}: {
  areas: (MapArea & { place: string })[];
  title?: string[];
  sub?: string;
}) {
  const [active, setActive] = useState<string | null>(null);

  return (
    <Section theme="yellow" aria-labelledby="loc-title" className="py-20 md:py-28">
      <div className="container-x">
        <div className="mb-12 flex flex-col justify-between gap-6 md:mb-16 lg:flex-row lg:items-end">
          <SectionHeading id="loc-title" eyebrow="Service areas" title={title} sub={sub} />
          <Link href="/locations" className="group flex items-center gap-2 font-display text-lg font-bold underline decoration-sun decoration-[3px] underline-offset-[6px] lg:pb-4">
            All service areas <ArrowUpRight className="size-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden />
          </Link>
        </div>

        <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-12">
          <motion.ul
            className="order-2 grid grid-cols-2 gap-3 lg:order-1"
            variants={staggerParent}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
          >
            {areas.map((l, i) => {
              const on = active === l.slug;
              return (
                <motion.li key={l.slug} variants={staggerChild} className={cn(i === areas.length - 1 && areas.length % 2 === 1 && "col-span-2")}>
                  <Link
                    href={`/locations#${l.slug}`}
                    onMouseEnter={() => setActive(l.slug)}
                    onMouseLeave={() => setActive(null)}
                    onFocus={() => setActive(l.slug)}
                    onBlur={() => setActive(null)}
                    className={cn(
                      "group flex h-full items-center justify-between gap-3 rounded-[1.25rem] border p-3.5 transition-all duration-300 sm:p-5",
                      on ? "-translate-y-1 border-sun bg-sun text-ink shadow-hard" : "border-white/15 bg-ink-800 text-white",
                    )}
                  >
                    <span>
                      <h3 className="text-base font-extrabold sm:text-xl">{l.city}</h3>
                      <span className={cn("mt-1.5 hidden text-sm sm:block", on ? "text-ink/80" : "text-white/70")}>{l.place}</span>
                    </span>
                    <PawIcon className={cn("size-5 shrink-0 transition-transform duration-500 ease-spring", on ? "rotate-12 scale-125" : "-rotate-12 text-sun")} />
                  </Link>
                </motion.li>
              );
            })}
          </motion.ul>

          <motion.div
            className="order-1 lg:order-2"
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <AreaMap areas={areas} active={active} onActive={setActive} hrefBase="/locations" pulse />
          </motion.div>
        </div>
      </div>
    </Section>
  );
}
