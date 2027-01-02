"use client";

import { motion } from "motion/react";
import { ArrowRight, Check, Gift } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { PawIcon } from "@/components/ui/Icons";
import { QuoteButton } from "@/components/ui/QuoteButton";
import { Reveal, staggerChild, staggerParent } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { TiltCard } from "@/components/ui/TiltCard";
import { homeServiceCards, serviceHref, services, type HomeServiceCard } from "@/lib/content";
import { cn } from "@/lib/utils";

/** `large` is the two-across top row; the rest sit three across with slightly smaller type. */
function ServiceCard({ f, large, className }: { f: HomeServiceCard; large: boolean; className: string }) {
  const s = services.find((x) => x.slug === f.slug)!;
  return (
    <motion.li variants={staggerChild} className={className}>
      <TiltCard max={3} className="h-full rounded-[2rem]">
        <Link
          href={serviceHref(f.slug)}
          className="border-hard relative flex h-full flex-col overflow-hidden rounded-[2rem] bg-ink-800 text-white shadow-hard transition-[border-color,box-shadow] duration-300 hover:border-sun hover:shadow-hard-lg"
        >
          <div className="relative aspect-[16/10] overflow-hidden">
            <Image
              src={f.image.src}
              alt={f.image.alt}
              fill
              sizes={large ? "(min-width: 1280px) 38rem, (min-width: 768px) 46vw, 92vw" : "(min-width: 1280px) 26rem, (min-width: 1024px) 31vw, (min-width: 768px) 92vw, 92vw"}
              className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
              style={{ objectPosition: f.image.position }}
            />
            <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink-800 to-transparent" />
            <span className="border-hard absolute bottom-4 left-5 grid size-14 place-items-center rounded-2xl bg-sun text-ink transition-transform duration-500 ease-spring group-hover:-rotate-6 group-hover:scale-110 md:left-7">
              <ServiceIcon name={s.icon} className="size-7" strokeWidth={2.2} />
            </span>
          </div>
          <div className="relative flex flex-1 flex-col gap-4 p-5 pt-3 md:p-7 md:pt-4">
            <PawIcon aria-hidden className="absolute -right-6 -bottom-8 size-36 rotate-[-18deg] text-sun/[0.06] transition-transform duration-700 group-hover:rotate-0 group-hover:scale-110" />
            <h3 className={cn("text-3xl font-extrabold", large ? "lg:text-4xl" : "lg:text-2xl xl:text-[1.75rem]")}>{s.name}</h3>
            <p className={cn("text-lg text-white/80", !large && "lg:text-base")}>{f.body}</p>
            <ul className="flex flex-col gap-2.5">
              {f.points.map((p) => (
                <li key={p} className="flex items-start gap-2.5 font-semibold text-white/90">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-sun text-ink">
                    <Check className="size-3.5" strokeWidth={3.5} aria-hidden />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
            <p className="flex items-start gap-2 rounded-2xl border border-sun/35 bg-sun/[0.07] px-4 py-3 text-sm text-white/85">
              {f.promo ? <Gift className="size-5 shrink-0 text-sun" aria-hidden /> : <PawIcon className="mt-0.5 size-4 shrink-0 text-sun" />}
              {f.note}
            </p>
            <span className="mt-auto flex items-center gap-2 pt-1 font-display text-lg font-bold text-sun">
              {f.cta} <ArrowRight className="size-5 transition-transform group-hover:translate-x-1.5" aria-hidden />
            </span>
          </div>
        </Link>
      </TiltCard>
    </motion.li>
  );
}

/** Homepage services: five matching cards, the two flagships (pet waste, turf) first. */
export function Services({
  title = ["Outdoor cleaning", "services in El Paso."],
  eyebrow = "Our services",
  sub = "Five services from one local, pet-friendly crew. Book just one, or combine several in a single quote request.",
}: {
  title?: string[];
  eyebrow?: string;
  sub?: string;
}) {
  return (
    <Section theme="white" id="services" aria-labelledby="services-title" className="py-20 md:py-28">
      <div className="container-x">
        <SectionHeading
          id="services-title"
          eyebrow={eyebrow}
          title={title}
          sub={sub}
          className="mb-12 md:mb-16"
        />
        <motion.ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-6" variants={staggerParent} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }}>
          {homeServiceCards.map((f, i) => (
            <ServiceCard key={f.slug} f={f} large={i < 2} className={cn(i < 2 ? "lg:col-span-3" : "lg:col-span-2", i === 4 && "md:max-lg:col-span-2")} />
          ))}
        </motion.ul>
        <Reveal className="mt-12 flex flex-wrap items-center gap-4">
          <QuoteButton size="lg" magnetic />
          <Button href="/services" variant="light" size="lg" icon={<ArrowRight className="size-5" aria-hidden />}>
            Compare All Services
          </Button>
        </Reveal>
      </div>
    </Section>
  );
}
