/**
 * Master service-page sections. Each one takes its slice of a ServicePageConfig and renders
 * nothing when that slice is missing. Server components: only the animated headings, the
 * before/after slider and the How-it-works path ship client JavaScript.
 */
import { ArrowRight, ArrowUpRight, BadgeCheck, Camera, Check, CircleCheck, MapPin, Plus, Quote } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { BeforeAfterSlider, CompositeCard } from "@/components/home/BeforeAfter";
import { Mascot } from "@/components/mascot/Mascot";
import { GoogleIcon, PawIcon } from "@/components/ui/Icons";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stars } from "@/components/ui/Stars";
import { locations, reviewHighlights, site, transformations } from "@/lib/content";
import type { GoogleReview } from "@/lib/google-reviews";
import type { Faq, ServicePageConfig } from "@/lib/service-pages/types";
import { cn } from "@/lib/utils";
import { CtaButton } from "./CtaButton";

const H2 = "text-[clamp(2.1rem,4.6vw,3.75rem)]";

/* ------------------------------------------------------------------ Overview */
export function OverviewSection({ data }: { data: ServicePageConfig["overview"] }) {
  if (!data) return null;
  return (
    <Section theme="white" aria-labelledby="overview-title" className="py-20 md:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <div className="flex flex-col gap-6">
          <SectionHeading id="overview-title" eyebrow="The service" title={data.heading} titleClassName={H2} textMode="inline" />
          {data.paragraphs.map((p) => (
            <p key={p} className="text-muted text-lg md:text-xl">
              {p}
            </p>
          ))}
        </div>
        {data.highlights && (
          <div className="self-start">
            <h3 className="mb-5 text-2xl font-extrabold md:text-3xl">{data.highlights.heading}</h3>
            <ul className="grid gap-4 sm:grid-cols-2">
              {data.highlights.items.map((h) => (
                <li key={h.title} className="flex flex-col gap-2 rounded-[1.5rem] border border-white/12 bg-ink-800 p-5">
                  <span className="flex items-center gap-2 font-display text-lg font-extrabold text-white">
                    <PawIcon className="size-4 text-sun" /> {h.title}
                  </span>
                  <span className="text-sm text-white/75">{h.body}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------- Service cards */
export type ServiceCard = {
  title: string;
  body: string;
  href: string;
  cta: string;
  image?: { src: string; alt: string };
  /** Show the mascot on a black panel instead of a photo. */
  mascot?: boolean;
};

/** Hub grid linking to every service page (crawlable <a> links, equal-height cards). */
export function ServiceCardsSection({ id, heading, intro, eyebrow, cards }: { id: string; heading: string; intro?: string; eyebrow?: string; cards: ServiceCard[] }) {
  return (
    <Section theme="white" id={id} aria-labelledby={`${id}-title`} className="scroll-mt-24 py-16 md:py-28">
      <div className="container-x flex flex-col gap-10 md:gap-12">
        <SectionHeading id={`${id}-title`} eyebrow={eyebrow} title={heading} sub={intro} titleClassName={H2} textMode="inline" />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((c) => (
            <li key={c.href} className="h-full">
              <Link
                href={c.href}
                className="group border-hard flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white text-ink shadow-hard-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-hard"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-ink">
                  {c.image ? (
                    <Image src={c.image.src} alt={c.image.alt} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  ) : c.mascot ? (
                    <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(60%_60%_at_50%_60%,rgb(255_204_36/0.25),transparent_70%)]">
                      <Mascot pose="waving" aria-hidden sizes="12rem" className="h-[85%]" />
                    </div>
                  ) : null}
                </div>
                <div className="flex flex-1 flex-col gap-3 p-6">
                  <h3 className="text-2xl font-extrabold">{c.title}</h3>
                  <p className="text-charcoal">{c.body}</p>
                  <span className="mt-auto flex items-center gap-1.5 pt-2 font-bold underline decoration-tangerine decoration-2 underline-offset-4">
                    {c.cta} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

/* --------------------------------------------------------------------- Signs */
export function SignsSection({ data }: { data: ServicePageConfig["signs"] }) {
  if (!data) return null;
  return (
    <Section theme="black" aria-labelledby="signs-title" className="py-20 md:py-28">
      <div className="container-x flex flex-col gap-12">
        <SectionHeading id="signs-title" eyebrow={data.eyebrow ?? "Is it time?"} title={data.heading} sub={data.intro} titleClassName={H2} textMode="inline" />
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.map(({ icon: Icon, title, body }, i) => (
            <li key={title} className="relative flex flex-col gap-4 overflow-hidden rounded-[1.75rem] border border-white/12 bg-ink-800 p-7">
              {data.numbered !== false && (
                <span aria-hidden className="absolute -top-3 right-4 font-display text-[5.5rem] leading-none font-extrabold text-sun/10">
                  {String(i + 1).padStart(2, "0")}
                </span>
              )}
              <span className="grid size-14 place-items-center rounded-2xl bg-sun text-ink">
                <Icon className="size-7" strokeWidth={2.1} aria-hidden />
              </span>
              <h3 className="text-2xl font-extrabold text-white">{title}</h3>
              <p className="text-white/75">{body}</p>
            </li>
          ))}
          {data.cta && (
            <li className="border-hard flex flex-col items-start justify-center gap-5 rounded-[1.75rem] bg-sun p-7 text-ink shadow-hard">
              <p className="font-display text-2xl leading-tight font-extrabold">{data.cta.text}</p>
              <CtaButton cta={data.cta.cta} variant="dark" size="md" />
            </li>
          )}
        </ol>
      </div>
    </Section>
  );
}

/* ---------------------------------------------------------------- Quote-based */
export function QuoteSection({ data }: { data: ServicePageConfig["quote"] }) {
  if (!data) return null;
  return (
    <Section theme="yellow" id="pricing" aria-labelledby="quote-title" className="py-20 md:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <div className="flex flex-col gap-8">
          <SectionHeading id="quote-title" eyebrow="Quotes & maintenance" title={data.heading} sub={data.intro} titleClassName={H2} textMode="inline" />
          <div>
            <h3 className="mb-4 text-2xl font-extrabold">{data.factorsHeading}</h3>
            <ul className="grid gap-3 sm:grid-cols-2">
              {data.factors.map((f) => (
                <li key={f} className="flex items-start gap-3 rounded-2xl border border-white/12 bg-ink-800 px-4 py-3 text-white/85">
                  <CircleCheck className="mt-0.5 size-5 shrink-0 text-sun" aria-hidden /> {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="flex flex-col gap-5 self-start">
          <ul className="grid gap-5 sm:grid-cols-2">
            {data.options.map((o) => (
              <li key={o.title} className="border-hard flex flex-col gap-3 rounded-[1.75rem] bg-white p-6 text-ink shadow-hard md:p-7">
                <span className="self-start rounded-full bg-ink px-3 py-1 text-xs font-bold tracking-wide text-white uppercase">{o.cadence}</span>
                <h3 className="font-display text-2xl font-extrabold">{o.title}</h3>
                <p className="font-display text-xl font-extrabold">Free custom quote</p>
                <p className="text-charcoal">{o.body}</p>
              </li>
            ))}
          </ul>
          {data.photoTip && (
            <div className="border-hard flex flex-col gap-5 rounded-[1.75rem] bg-sun p-6 text-ink shadow-hard-lg md:p-7">
              <div className="flex items-start gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-ink text-sun">
                  <Camera className="size-6" aria-hidden />
                </span>
                <div>
                  <h3 className="text-xl font-extrabold">{data.photoTip.title}</h3>
                  <p className="mt-1 text-charcoal">{data.photoTip.body}</p>
                </div>
              </div>
              {data.checklist && (
                <div>
                  <h4 className="mb-2 font-display text-base font-extrabold">{data.checklist.title}</h4>
                  <ul className="grid gap-x-4 gap-y-1.5 text-sm text-charcoal sm:grid-cols-2">
                    {data.checklist.items.map((c) => (
                      <li key={c} className="flex items-start gap-2">
                        <Check className="mt-0.5 size-4 shrink-0" aria-hidden /> {c}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <CtaButton cta={data.photoTip.cta} variant="dark" size="md" className="max-w-full self-start text-center whitespace-normal!" />
            </div>
          )}
          {data.footnote && <p className="text-sm text-white/70">{data.footnote}</p>}
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------- Pricing */
export function PricingSection({ data, cta }: { data: ServicePageConfig["pricing"]; cta: ServicePageConfig["hero"]["primaryCta"] }) {
  if (!data) return null;
  return (
    <Section theme="yellow" id="pricing" aria-labelledby="pricing-title" className="py-20 md:py-28">
      <div className="container-x flex flex-col gap-12">
        <SectionHeading id="pricing-title" eyebrow="Plans & pricing" title={data.heading} sub={data.intro} titleClassName={H2} textMode="inline" />
        {data.groups.map((g) => (
          <div key={g.id} className="flex flex-col gap-5">
            <div className="flex flex-col gap-1">
              <h3 className="text-2xl font-extrabold md:text-3xl">{g.label}</h3>
              <p className="text-white/75">{g.description}</p>
            </div>
            <ul className={cn("grid gap-5", g.plans.length > 1 ? "md:grid-cols-3" : "max-w-xl")}>
              {g.plans.map((p) => (
                <li
                  key={p.name}
                  className={cn(
                    "border-hard relative flex flex-col gap-4 rounded-[1.75rem] p-6 text-ink md:p-7",
                    p.highlight ? "bg-sun shadow-hard-lg" : "bg-white shadow-hard",
                  )}
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-ink px-3 py-1 text-xs font-bold tracking-wide text-white uppercase">{p.cadence}</span>
                    {p.highlight && <span className="rounded-full border border-ink/30 px-3 py-1 text-xs font-bold">{p.highlight}</span>}
                  </div>
                  <h4 className="font-display text-2xl font-extrabold">{p.name}</h4>
                  <p className="font-display text-4xl leading-none font-extrabold tracking-tight">{p.price}</p>
                  <p className="text-charcoal">{p.summary}</p>
                  {p.promoEligible && data.promoBadge && (
                    <p className="mt-auto flex items-center gap-2 rounded-xl bg-ink px-3 py-2 text-sm font-bold text-sun">
                      <BadgeCheck className="size-4 shrink-0" aria-hidden /> {data.promoBadge}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="flex flex-col items-start gap-5 md:flex-row md:items-center md:justify-between">
          {data.footnote && <p className="max-w-3xl text-sm text-white/70">{data.footnote}</p>}
          <CtaButton cta={cta} variant="sun" className="shrink-0" />
        </div>
      </div>
    </Section>
  );
}

/* ---------------------------------------------------------------- Inclusions */
export function InclusionsSection({ data }: { data: ServicePageConfig["inclusions"] }) {
  if (!data) return null;
  return (
    <Section theme="white" aria-labelledby="included-title" className="py-20 md:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
        <div className="flex flex-col items-start gap-6">
          <SectionHeading id="included-title" eyebrow={data.eyebrow ?? "What's included"} title={data.heading} sub={data.intro} titleClassName={H2} textMode="inline" />
          {data.guarantee && (
            <div className="border-hard flex items-start gap-4 rounded-[1.75rem] bg-sun p-6 text-ink shadow-hard">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-ink text-sun">
                <BadgeCheck className="size-6" aria-hidden />
              </span>
              <div>
                <h3 className="text-xl font-extrabold">{data.guarantee.title}</h3>
                <p className="mt-1 text-charcoal">{data.guarantee.body}</p>
              </div>
            </div>
          )}
        </div>
        <ul className="grid gap-4 sm:grid-cols-2">
          {data.items.map(({ icon: Icon, title, body, href }) => {
            const inner = (
              <>
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-sun">
                  <Icon className="size-5" strokeWidth={2.2} aria-hidden />
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="font-display text-lg font-extrabold">{title}</h3>
                  <p className="text-sm text-charcoal">{body}</p>
                  {href && (
                    <span className="mt-1 flex items-center gap-1.5 text-sm font-bold text-ink underline decoration-tangerine decoration-2 underline-offset-4">
                      Learn more <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                    </span>
                  )}
                </div>
              </>
            );
            return (
              <li key={title}>
                {href ? (
                  <Link href={href} className="group border-hard flex h-full items-start gap-4 rounded-[1.5rem] bg-white p-5 text-ink transition-shadow hover:shadow-hard">
                    {inner}
                  </Link>
                ) : (
                  <div className="border-hard flex h-full items-start gap-4 rounded-[1.5rem] bg-white p-5 text-ink">{inner}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}

/* ---------------------------------------------------------------- Advantages */
export function AdvantagesSection({ data }: { data: ServicePageConfig["advantages"] }) {
  if (!data) return null;
  return (
    <Section theme="yellow" aria-labelledby="why-title" className="py-20 md:py-28">
      <div className="container-x flex flex-col gap-12">
        <SectionHeading id="why-title" eyebrow="Why Paw N Scoop" title={data.heading} sub={data.intro} titleClassName={H2} textMode="inline" />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.map(({ icon: Icon, title, body }) => (
            <li key={title} className="flex flex-col gap-4 rounded-[1.75rem] border border-white/12 bg-ink-800 p-7 transition-colors hover:border-sun/60">
              <span className="grid size-14 place-items-center rounded-2xl bg-sun text-ink">
                <Icon className="size-7" strokeWidth={2.1} aria-hidden />
              </span>
              <h3 className="text-2xl font-extrabold text-white">{title}</h3>
              <p className="text-white/75">{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------- Gallery */
export function GallerySection({ data, cta }: { data: ServicePageConfig["gallery"]; cta: ServicePageConfig["hero"]["primaryCta"] }) {
  if (!data) return null;
  const cats = ([] as string[]).concat(data.category);
  const grid = data.layout === "grid";
  const items = transformations.filter((t) => cats.includes(t.category));
  if (grid) items.sort((a, b) => cats.indexOf(a.category) - cats.indexOf(b.category));
  const photos = data.photos ?? [];
  if (!items.length && !photos.length) return null;
  return (
    <Section theme="black" id="results" aria-labelledby="results-title" className="overflow-hidden py-20 md:py-28">
      <div className={cn("container-x grid gap-12", !grid && "items-center lg:grid-cols-[1fr_1.1fr] lg:gap-20")}>
        <div className="flex flex-col items-start gap-7">
          <SectionHeading id="results-title" eyebrow="Before & after" title={data.heading} sub={data.intro} titleClassName={H2} textMode="inline" />
          <CtaButton cta={cta} variant="primary" magnetic />
        </div>
        <div className={grid ? "grid items-start gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4" : "flex flex-col gap-10"}>
          {items.map((t) => (
            <div key={t.title} className="mx-auto flex w-full max-w-xl flex-col gap-3">
              {"before" in t ? (
                <BeforeAfterSlider item={t} />
              ) : grid && t.slider ? (
                <BeforeAfterSlider item={{ category: t.category, title: t.title, ...t.slider }} />
              ) : (
                <CompositeCard item={t} />
              )}
              {data.captions?.[t.title] && <p className="text-sm text-white/70">{data.captions[t.title]}</p>}
              {data.categoryLinks?.[t.category] && (
                <Link
                  href={data.categoryLinks[t.category]!.href}
                  className="group flex items-center gap-1.5 self-start text-sm font-bold text-sun underline decoration-sun/50 underline-offset-4 hover:decoration-sun"
                >
                  {data.categoryLinks[t.category]!.label}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </Link>
              )}
            </div>
          ))}
          {photos.length > 0 && (
            <div className="mx-auto grid w-full max-w-xl gap-5 sm:grid-cols-2">
              {photos.map((p, i) => (
                <figure key={p.src} className={cn("flex flex-col gap-2", i === 0 && "sm:col-span-2")}>
                  <div className={cn("border-hard relative overflow-hidden rounded-[1.5rem] shadow-hard", i === 0 ? "aspect-[4/3]" : "aspect-square")}>
                    <Image src={p.src} alt={p.alt} fill sizes={i === 0 ? "(min-width: 1024px) 36rem, 92vw" : "(min-width: 1024px) 18rem, 46vw"} className="object-cover" />
                  </div>
                  <figcaption className="text-sm text-white/70">{p.caption}</figcaption>
                </figure>
              ))}
              {data.photoNote && <p className="text-xs text-white/55 sm:col-span-2">{data.photoNote}</p>}
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------- Reviews */
type ReviewData = { live: GoogleReview[]; rating: number; count: number; url: string; reviewUrl: string };

/** Live Google reviews filtered to this service, or summarized review themes (never invented quotes). */
export function ReviewsBlock({ data, reviews }: { data: ServicePageConfig["reviews"]; reviews: ReviewData }) {
  if (!data) return null;
  const words = data.keywords.map((k) => k.toLowerCase());
  const matching = reviews.live.filter((r) => r.rating >= 4 && words.some((w) => r.text.toLowerCase().includes(w))).slice(0, 3);
  const highlights = (data.fallbackHighlights ?? [])
    .map((t) => reviewHighlights.find((h) => h.title === t))
    .filter((h): h is (typeof reviewHighlights)[number] => !!h);

  return (
    <Section theme="white" id="reviews" aria-labelledby="svc-reviews-title" className="py-20 md:py-28">
      <div className="container-x flex flex-col gap-12">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            id="svc-reviews-title"
            eyebrow="Google reviews"
            title={data.heading}
            sub={[matching.length ? undefined : data.intro, data.countNote].filter(Boolean).join(" ") || undefined}
            titleClassName={H2}
            textMode="inline"
          />
          <a
            href={reviews.url}
            target="_blank"
            rel="noopener noreferrer"
            className="border-hard flex shrink-0 items-center gap-4 self-start rounded-[1.5rem] bg-white px-5 py-4 text-ink shadow-hard lg:self-auto"
          >
            <GoogleIcon className="size-8" />
            <span className="font-display text-4xl font-extrabold">{reviews.rating.toFixed(1)}</span>
            <span className="flex flex-col">
              <Stars rating={reviews.rating} size="size-4" />
              <span className="text-sm font-semibold text-charcoal">{reviews.count} reviews on Google</span>
            </span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>

        {matching.length > 0 ? (
          <ul className="grid gap-5 md:grid-cols-3">
            {matching.map((r) => (
              <li key={r.author + r.when} className="border-hard relative flex flex-col gap-4 rounded-[1.75rem] bg-white p-7 text-ink shadow-hard">
                <Quote className="absolute right-6 bottom-6 size-12 text-ink/10" aria-hidden />
                <Stars rating={r.rating} size="size-4" />
                <blockquote className="line-clamp-[8] text-charcoal">{r.text}</blockquote>
                <p className="mt-auto text-sm font-bold">
                  {r.authorUrl ? (
                    <a href={r.authorUrl} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
                      {r.author}
                    </a>
                  ) : (
                    r.author
                  )}
                  <span className="font-normal text-charcoal"> · {r.when} on Google</span>
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {highlights.map((h) => (
              <li key={h.title} className="flex flex-col gap-2 rounded-[1.5rem] border border-white/12 bg-ink-800 p-6">
                <Stars rating={5} size="size-4" />
                <h3 className="text-xl font-extrabold text-white">{h.title}</h3>
                <p className="text-white/75">{h.body}</p>
              </li>
            ))}
          </ul>
        )}

        <div className="flex flex-wrap items-center gap-4">
          <a href={reviews.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 font-display text-lg font-bold underline decoration-sun decoration-[3px] underline-offset-[6px]">
            Read all {reviews.count} reviews on Google <ArrowUpRight className="size-5" aria-hidden />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a href={reviews.reviewUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-white/70 underline underline-offset-4 hover:text-white">
            Already a customer? Review us on Google
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </Section>
  );
}

/* --------------------------------------------------------------------- Areas */
export function AreasSection({ data }: { data: ServicePageConfig["areas"] }) {
  if (!data) return null;
  return (
    <Section theme="yellow" aria-labelledby="areas-title" className="py-20 md:py-28">
      <div className="container-x flex flex-col gap-10">
        <SectionHeading id="areas-title" eyebrow="Service areas" title={data.heading} sub={data.intro} titleClassName={H2} textMode="inline" />
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {locations.map((l) => (
            <li key={l.slug}>
              <Link
                href={`/locations#${l.slug}`}
                className="group flex items-center justify-between gap-3 rounded-[1.25rem] border border-white/12 bg-ink-800 px-5 py-4 font-semibold text-white transition-colors hover:border-sun/60"
              >
                <span className="flex items-center gap-2.5">
                  <MapPin className="size-4 text-sun" aria-hidden /> {data.linkLabel(l.city)}
                </span>
                <ArrowRight className="size-4 text-sun transition-transform group-hover:translate-x-1" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/locations" className="self-start font-display text-lg font-bold underline decoration-sun decoration-[3px] underline-offset-[6px]">
          View our El Paso County service map
        </Link>
      </div>
    </Section>
  );
}

/* ---------------------------------------------------------------------- FAQs */
/** Native <details>: every answer is in the server HTML, keyboard/screen-reader friendly, no JS. */
export function FaqBlock({ heading, intro, items }: { heading: string; intro?: string; items: Faq[] }) {
  if (!items.length) return null;
  return (
    <Section theme="black" id="faq" aria-labelledby="svc-faq-title" className="py-20 md:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
        <div className="flex flex-col items-start gap-6 lg:sticky lg:top-28 lg:self-start">
          <SectionHeading id="svc-faq-title" eyebrow="FAQ" title={heading} sub={intro} titleClassName={H2} textMode="inline" />
          <Link href="/faq" className="group flex items-center gap-2 font-display text-lg font-bold underline decoration-sun decoration-[3px] underline-offset-[6px]">
            All FAQs <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
        </div>
        <div className="flex flex-col gap-3">
          {items.map((f, i) => (
            <details key={f.q} open={i === 0} className="faq-item border-hard group overflow-hidden rounded-3xl bg-white text-ink open:bg-sun-100">
              <summary className="flex cursor-pointer items-center justify-between gap-4 rounded-3xl px-5 py-5 md:px-7">
                <h3 className="font-display text-lg leading-tight font-bold tracking-tight md:text-xl">{f.q}</h3>
                <span className="faq-icon grid size-9 shrink-0 place-items-center rounded-full bg-sun text-ink transition-transform duration-300" aria-hidden>
                  <Plus className="size-5" />
                </span>
              </summary>
              <div className="px-5 pb-6 md:px-7">
                <p className="text-base text-charcoal md:text-lg">{f.a}</p>
                {f.links && (
                  <p className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                    {f.links.map((l) => (
                      <Link key={l.href} href={l.href} className="font-bold underline decoration-tangerine decoration-2 underline-offset-4">
                        {l.label}
                      </Link>
                    ))}
                  </p>
                )}
              </div>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------- Related */
export function RelatedSection({ data }: { data: ServicePageConfig["related"] }) {
  if (!data) return null;
  return (
    <Section theme="white" aria-labelledby="related-title" className="py-20 md:py-28">
      <div className="container-x flex flex-col gap-10">
        <SectionHeading id="related-title" eyebrow="More yard care" title={data.heading} sub={data.intro} titleClassName={H2} textMode="inline" />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {data.items.map(({ icon: Icon, href, title, body }) => (
            <li key={href}>
              <Link
                href={href}
                className="group flex h-full flex-col gap-3 rounded-[1.5rem] border border-white/12 bg-ink-800 p-6 transition-colors hover:border-sun/60"
              >
                <span className="grid size-12 place-items-center rounded-2xl bg-sun text-ink">
                  <Icon className="size-6" strokeWidth={2.1} aria-hidden />
                </span>
                <h3 className="text-xl font-extrabold text-white">{title}</h3>
                <span className="text-sm text-white/75">{body}</span>
                <span className="mt-auto flex items-center gap-1.5 text-sm font-bold text-sun">
                  Learn more <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

/* ----------------------------------------------------------------- Final CTA */
export function FinalCtaSection({ data, image, children }: { data: ServicePageConfig["finalCta"]; image?: ServicePageConfig["hero"]["image"]; /** Extra actions under the main buttons. */ children?: ReactNode }) {
  if (!data) return null;
  return (
    <Section theme="yellow" aria-labelledby="final-cta-title" className="overflow-hidden py-20 md:py-28">
      <div className="container-x relative grid items-center gap-12 lg:grid-cols-[1.4fr_1fr]">
        <div className="flex flex-col items-start gap-7">
          {data.slogan && <p className="slogan-shimmer font-display text-xl font-extrabold tracking-tight md:text-2xl">{site.tagline}</p>}
          <SectionHeading id="final-cta-title" title={data.heading} sub={data.body} titleClassName="text-[clamp(2.6rem,7vw,6rem)] leading-[0.9]" textMode="inline" />
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
            <CtaButton cta={data.cta} variant="sun" magnetic className="w-full sm:w-auto" />
            {data.secondaryCta && <CtaButton cta={data.secondaryCta} variant="outline" className="w-full sm:w-auto" />}
            {data.tertiaryCta && (
              <Link href={data.tertiaryCta.href} className="py-2 text-center font-display text-lg font-bold underline decoration-sun decoration-[3px] underline-offset-[6px] sm:px-2">
                {data.tertiaryCta.label}
              </Link>
            )}
          </div>
          {children}
          {data.note && (
            <p className="flex max-w-2xl items-start gap-2 text-sm font-semibold text-white/80">
              <Check className="mt-0.5 size-4 shrink-0 text-sun" aria-hidden /> {data.note}
            </p>
          )}
        </div>
        {image && (
          <div className="border-hard relative mx-auto aspect-square w-full max-w-sm overflow-hidden rounded-[2rem] shadow-hard-lg">
            <Image src={image.src} alt="" fill sizes="(min-width: 1024px) 24rem, 80vw" className="object-cover" />
          </div>
        )}
        {!image && data.mascot && (
          <div className="relative mx-auto w-full max-w-[16rem] lg:max-w-sm">
            <div aria-hidden className="animate-blob absolute inset-[6%] bg-[radial-gradient(circle,rgb(255_204_36/0.35),rgb(255_204_36/0.08)_70%)]" />
            <Mascot pose={data.mascot} sizes="(min-width: 1024px) 24rem, 16rem" className="relative h-auto w-full" aria-hidden />
          </div>
        )}
      </div>
    </Section>
  );
}
