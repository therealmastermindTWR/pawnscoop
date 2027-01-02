import { Gift, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { Mascot } from "@/components/mascot/Mascot";
import { Section } from "@/components/ui/Section";
import { site } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Stars } from "@/components/ui/Stars";
import { PawIcon } from "@/components/ui/Icons";
import type { ServicePageConfig } from "@/lib/service-pages/types";
import { CtaButton } from "./CtaButton";

type Props = { config: ServicePageConfig; rating: { value: number; count: number; url: string }; /** Extra content between the description and the CTAs, e.g. the FAQ search bar. */ children?: ReactNode };

/**
 * Above-the-fold hero. Server-rendered with a CSS-only entrance (`.rise`) so the H1, copy and
 * CTAs paint without waiting for JavaScript. The hero photo is the LCP image and loads first.
 */
export function ServiceHero({ config, rating, children }: Props) {
  const { hero, name } = config;
  const d = (ms: number) => ({ animationDelay: `${ms}ms` });

  return (
    <Section theme="black" aria-labelledby="page-title" className={cn("group/hero overflow-hidden", hero.compact ? "pt-9 pb-10 md:pt-14 md:pb-12" : "pt-10 pb-20 md:pt-14 md:pb-24")}>
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_45%_at_15%_0%,rgb(255_204_36/0.13),transparent_70%),radial-gradient(40%_40%_at_100%_100%,rgb(255_153_0/0.1),transparent_70%)]" />

      <div className={cn("container-x relative grid items-center gap-12 lg:gap-14", hero.art ? "max-lg:flex max-lg:flex-col max-lg:items-start max-lg:gap-5 lg:grid-cols-[1.1fr_1fr]" : "lg:grid-cols-[1.5fr_1fr]")}>
        <div className={cn("flex flex-col items-start gap-5", !!hero.art && "max-lg:contents")}>
          <nav aria-label="Breadcrumb" className="rise" style={d(0)}>
            <ol className="flex flex-wrap items-center gap-2 text-sm font-semibold text-white/80">
              <li>
                <Link href="/" className="underline-offset-4 hover:underline">
                  Home
                </Link>
              </li>
              {(config.breadcrumbParents ?? [{ name: "Services", href: "/services" }]).map((p) => (
                <Fragment key={p.href}>
                  <li aria-hidden>/</li>
                  <li>
                    <Link href={p.href} className="underline-offset-4 hover:underline">
                      {p.name}
                    </Link>
                  </li>
                </Fragment>
              ))}
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-white/60">
                {name}
              </li>
            </ol>
          </nav>

          <p
            className={cn(
              "rise eyebrow inline-flex items-center gap-2 rounded-full border border-sun/45 bg-sun/[0.06] px-3.5 py-1.5 text-sun",
              // Leaves room for the small mobile mascot beside it.
              hero.slogan && "max-sm:px-3 max-sm:text-[0.68rem] max-sm:tracking-[0.03em]",
            )}
            style={d(40)}
          >
            <PawIcon className="size-3.5" /> {hero.eyebrow}
          </p>

          {hero.slogan && (
            <p className="rise" style={d(60)}>
              <span className="slogan-shimmer font-display text-xl font-extrabold tracking-tight md:text-2xl">{site.tagline}</span>
            </p>
          )}

          <h1 id="page-title" className={cn(!hero.animateHeadline && "rise", "leading-[0.98] font-extrabold tracking-[-0.045em] text-white", hero.compact ? "text-[clamp(2.1rem,4vw,3.5rem)]" : "text-[clamp(2.3rem,4.6vw,4.1rem)]")} style={d(80)}>
            {hero.animateHeadline
              ? hero.h1.split(" ").map((w, i) => (
                  <Fragment key={i}>
                    {i > 0 && " "}
                    <span className="rise inline-block" style={d(80 + i * 45)}>
                      {w}
                    </span>
                  </Fragment>
                ))
              : hero.h1}
          </h1>

          <p className="rise max-w-2xl text-lg text-white/80 md:text-xl" style={d(160)}>
            {hero.description}
          </p>

          {children && (
            <div className="rise w-full" style={d(200)}>
              {children}
            </div>
          )}

          {/* Steps aside while a search is active (see FaqSearch) so the answers sit right under the search bar. */}
          <div className="rise flex w-full flex-col gap-3 group-has-[[data-searching]]/hero:hidden sm:w-auto sm:flex-row sm:flex-wrap sm:items-center" style={d(240)}>
            <CtaButton cta={hero.primaryCta} variant="sun" magnetic className="w-full sm:w-auto" />
            {hero.secondaryCta && hero.tertiaryCta ? (
              <div className="grid grid-cols-2 gap-3 sm:flex">
                <CtaButton cta={hero.secondaryCta} variant="outline" className="w-full px-4 sm:w-auto sm:px-7" />
                <CtaButton cta={hero.tertiaryCta} variant="outline" className="w-full px-4 sm:w-auto sm:px-7" />
              </div>
            ) : (
              hero.secondaryCta && <CtaButton cta={hero.secondaryCta} variant="outline" className="w-full sm:w-auto" />
            )}
          </div>

          {hero.trustNote && (
            <p className="rise flex items-center gap-2 text-sm font-semibold text-white/85" style={d(280)}>
              <MapPin className="size-4 shrink-0 text-sun" aria-hidden /> {hero.trustNote}
            </p>
          )}

          {hero.showRating && (
            <a
              href={rating.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rise flex flex-wrap items-center gap-2 text-sm font-semibold text-white/85 hover:text-white"
              style={d(300)}
            >
              <Stars rating={rating.value} size="size-4" />
              <span>
                Rated {rating.value.toFixed(1)} on Google · {rating.count} reviews
              </span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}

          {hero.promo && (
            <div className="rise order-2 flex max-w-xl items-start gap-3 rounded-2xl border border-sun/40 bg-sun/[0.07] px-4 py-3" style={d(340)}>
              <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-full bg-sun text-ink">
                <Gift className="size-5" aria-hidden />
              </span>
              <p className="text-sm text-white/80">
                <strong className="block font-display text-base text-sun">{hero.promo.title}</strong>
                {hero.promo.terms}
              </p>
            </div>
          )}
        </div>

        {hero.art && (
          <div className="rise order-1 w-full max-w-lg max-lg:mx-auto lg:max-w-none" style={d(120)}>
            {hero.art}
          </div>
        )}

        {!hero.image && hero.mascot && (
          // Mobile: tucked beside the breadcrumb so the CTAs and service grid stay close. Desktop: right column.
          <div className="rise absolute top-0 right-4 flex justify-end lg:relative lg:right-auto lg:mx-auto lg:justify-end" style={d(120)}>
            <span aria-hidden className="absolute inset-x-6 bottom-2 h-1/2 rounded-full bg-sun/20 blur-3xl" />
            <Mascot
              pose={hero.mascot.pose}
              title={hero.mascot.title}
              priority
              sizes="(min-width: 1024px) 22rem, 6rem"
              className={cn("drop-shadow-[0_18px_40px_rgb(0_0_0/0.55)]", hero.compact ? "h-20 sm:h-28 lg:h-80" : "h-24 sm:h-32 lg:h-[26rem]")}
            />
          </div>
        )}

        {hero.image && (
          <div className={cn("rise relative mx-auto w-full max-w-md lg:max-w-none", hero.mascot && "mb-10 lg:mb-0")} style={d(120)}>
            <div
              className={cn(
                "border-hard relative overflow-hidden rounded-[2rem] shadow-hard-lg",
                hero.imageShape === "landscape" ? "aspect-[4/3]" : "aspect-[4/5] max-h-[38rem]",
              )}
            >
              <Image
                src={hero.image.src}
                alt={hero.image.alt}
                fill
                preload
                fetchPriority="high"
                sizes="(min-width: 1024px) 40vw, (min-width: 640px) 28rem, 92vw"
                className="object-cover"
              />
            </div>
            {hero.imageLabel && (
              <p className="absolute -bottom-4 left-4 flex items-center gap-1.5 rounded-full bg-sun px-3.5 py-1.5 text-sm font-bold text-ink shadow-hard-sm">
                <PawIcon className="size-4" /> {hero.imageLabel}
              </p>
            )}
            {hero.mascot && (
              <Mascot
                pose={hero.mascot.pose}
                title={hero.mascot.title}
                sizes="(min-width: 1024px) 14rem, 10rem"
                className="absolute -right-3 -bottom-14 h-40 drop-shadow-[0_12px_30px_rgb(0_0_0/0.55)] sm:h-48 lg:-right-8 lg:-bottom-20 lg:h-60"
              />
            )}
          </div>
        )}
      </div>
    </Section>
  );
}
