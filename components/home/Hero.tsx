"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Building2, MapPin, Phone, Play } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useIntro } from "@/components/providers/IntroProvider";
import { QuoteButton } from "@/components/ui/QuoteButton";
import { Section } from "@/components/ui/Section";
import { SplitText } from "@/components/ui/SplitText";
import { Stars } from "@/components/ui/Stars";
import { VideoLightbox } from "@/components/ui/VideoLightbox";
import { hero, promo, site, stats } from "@/lib/content";
import { HeroCarousel } from "./HeroCarousel";

const EASE = [0.16, 1, 0.3, 1] as const;

// Faint repeating paw prints behind the hero (inline SVG, no extra request).
const PAW_PATTERN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140' viewBox='0 0 140 140'%3E%3Cg fill='%23ffffff' fill-opacity='0.045'%3E%3Cg transform='translate(30 34) rotate(-18)'%3E%3Cpath d='M0 6c-7 0-14 8-14 14 0 5 4 7 8 6 3-1 4-1.5 6-1.5s3 .5 6 1.5c4 1 8-1 8-6C14 14 7 6 0 6z'/%3E%3Cellipse cx='-12' cy='-4' rx='4.5' ry='6'/%3E%3Cellipse cx='-4.5' cy='-12' rx='4.5' ry='6.5'/%3E%3Cellipse cx='4.5' cy='-12' rx='4.5' ry='6.5'/%3E%3Cellipse cx='12' cy='-4' rx='4.5' ry='6'/%3E%3C/g%3E%3Cg transform='translate(102 100) rotate(14)'%3E%3Cpath d='M0 6c-7 0-14 8-14 14 0 5 4 7 8 6 3-1 4-1.5 6-1.5s3 .5 6 1.5c4 1 8-1 8-6C14 14 7 6 0 6z'/%3E%3Cellipse cx='-12' cy='-4' rx='4.5' ry='6'/%3E%3Cellipse cx='-4.5' cy='-12' rx='4.5' ry='6.5'/%3E%3Cellipse cx='4.5' cy='-12' rx='4.5' ry='6.5'/%3E%3Cellipse cx='12' cy='-4' rx='4.5' ry='6'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")";

export function Hero() {
  const { ready } = useIntro();
  const reduce = useReducedMotion();
  const [video, setVideo] = useState(false);

  const show = (delay: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 22 },
    animate: ready ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 0.8, ease: EASE, delay },
  });

  return (
    <Section theme="black" aria-labelledby="hero-title" className="overflow-hidden pb-24">
      {/* background: paw pattern + soft golden glows */}
      <div aria-hidden className="pointer-events-none absolute inset-0" style={{ backgroundImage: PAW_PATTERN }} />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_45%_at_50%_0%,rgb(255_204_36/0.14),transparent_70%),radial-gradient(45%_40%_at_100%_100%,rgb(255_153_0/0.12),transparent_70%)]"
      />

      <div className="container-x relative flex flex-col items-center pt-16 text-center sm:pt-14 lg:pt-12">
        <motion.p
          {...show(0.05)}
          className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-4 py-2 text-sm font-semibold text-white/85 backdrop-blur"
        >
          <MapPin className="size-4 text-sun" aria-hidden />
          {hero.subtitle}
        </motion.p>

        <SplitText
          as="h1"
          id="hero-title"
          mode="chars"
          trigger="manual"
          play={ready}
          delay={0.1}
          stagger={0.024}
          lines={hero.headlineLines}
          // Sized from the viewport so the longest line (≈7em) always fits on one line.
          className="mt-7 text-[length:min(calc((100vw-2rem)/7.1),8.75rem)] leading-[0.95] font-extrabold tracking-[-0.045em] text-white sm:text-[length:min(calc((100vw-3rem)/7.1),8.75rem)]"
          lineClassName={(i) => (i === 1 ? "text-sun" : undefined)}
        />

        <motion.p {...show(0.45)} className="mt-6 max-w-2xl text-lg text-white/75 md:text-xl">
          {hero.description}
        </motion.p>

        {/* CTA bar (call + book), styled like a search pill */}
        <motion.div
          {...show(0.55)}
          className="mt-9 flex w-full max-w-xl flex-col gap-2 rounded-[2rem] bg-white p-2 shadow-[0_20px_50px_-20px_rgb(255_204_36/0.45)] sm:flex-row sm:items-center sm:rounded-full"
        >
          <a href={site.phoneHref} className="group flex flex-1 items-center justify-center gap-3 rounded-full px-4 py-3 text-ink sm:justify-start">
            <span className="grid size-9 place-items-center rounded-full bg-sun-100">
              <Phone className="size-4" aria-hidden />
            </span>
            <span className="text-left leading-tight">
              <span className="block text-xs font-semibold text-charcoal">Call or text</span>
              <span className="block font-display text-lg font-bold group-hover:underline">{site.phone}</span>
            </span>
          </a>
          <QuoteButton variant="sun" size="lg" magnetic className="w-full border-ink sm:w-auto">
            Book an Appointment
          </QuoteButton>
        </motion.div>

        <motion.p {...show(0.62)} className="mt-4 text-sm text-white/65">
          {promo.short}.
        </motion.p>

        <motion.div {...show(0.68)} className="mt-6 flex flex-col items-center gap-4">
          <Link
            href="/commercial"
            className="group inline-flex items-center gap-2.5 rounded-xl border border-white/20 bg-white/[0.04] px-4 py-2.5 text-sm font-semibold text-white/85 transition-colors hover:border-sun/60"
          >
            <Building2 className="size-4 text-sun" aria-hidden />
            Looking for commercial services?
            <span className="inline-flex items-center gap-1 text-sun">
              Click here <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </span>
          </Link>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
            <a href={site.googleProfileUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm font-semibold text-white/80 hover:text-white">
              <Stars rating={stats.rating} size="size-4" className="text-sun" />
              Rated {stats.rating.toFixed(1)} on Google · {stats.reviewCount} reviews
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            {site.videoUrl && (
              <button type="button" onClick={() => setVideo(true)} aria-haspopup="dialog" className="flex items-center gap-2 text-sm font-semibold text-white/80 hover:text-white">
                <Play className="size-4 fill-current text-sun" aria-hidden /> Watch how it works
              </button>
            )}
          </div>
        </motion.div>
      </div>

      <motion.div
        className="relative mt-14"
        initial={{ opacity: 0, y: reduce ? 0 : 40 }}
        animate={ready ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 1, ease: EASE, delay: 0.75 }}
      >
        <HeroCarousel />
      </motion.div>

      {site.videoUrl && <VideoLightbox open={video} onClose={() => setVideo(false)} />}
    </Section>
  );
}
