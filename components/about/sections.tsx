import { ArrowRight, Clock, Handshake, MapPin, MessageSquareText, Search, type LucideIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Mascot } from "@/components/mascot/Mascot";
import { PawIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { TiltCard } from "@/components/ui/TiltCard";
import { about, homeServiceCards, serviceHref, services, site } from "@/lib/content";
import { cn } from "@/lib/utils";

const H2 = "text-[clamp(2.1rem,4.6vw,3.75rem)]";
const textLink = "font-bold text-white underline decoration-sun decoration-2 underline-offset-4 hover:text-sun";

const growth = [
  {
    label: "Where we started",
    title: "Pet waste removal",
    body: (
      <>
        One unglamorous job, done dependably. It&apos;s still one of our flagships:{" "}
        <Link href={serviceHref("poop-scooping")} className={textLink}>
          dog poop removal in El Paso
        </Link>
        .
      </>
    ),
  },
  {
    label: "How we grew",
    title: "Complete yard care",
    body: (
      <>
        Our second flagship,{" "}
        <Link href={serviceHref("artificial-turf-cleaning")} className={textLink}>
          artificial turf cleaning
        </Link>
        , plus{" "}
        <Link href={serviceHref("lawn-care")} className={textLink}>
          lawn care
        </Link>
        ,{" "}
        <Link href={serviceHref("yard-cleanup")} className={textLink}>
          yard cleanups
        </Link>{" "}
        and{" "}
        <Link href={serviceHref("disinfecting-deodorizing")} className={textLink}>
          deodorizing
        </Link>
        .
      </>
    ),
  },
  {
    label: "Who we serve today",
    title: "Homes and businesses",
    body: (
      <>
        Residential yards and{" "}
        <Link href="/commercial" className={textLink}>
          commercial properties
        </Link>{" "}
        across El Paso County.
      </>
    ),
  },
];

/** How the company started and grew, with a photo of each of the five services and the EST. 2024 logo. */
export function StorySection() {
  return (
    <Section theme="white" id="our-story" aria-labelledby="story-title" className="overflow-hidden py-20 md:py-28">
      <div className="container-x">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-6">
            <SectionHeading id="story-title" eyebrow="Our story" title={about.story.title} titleClassName={H2} />
            {about.story.body.map((p) => (
              <Reveal key={p} y={24}>
                <p className="text-muted text-lg md:text-xl">{p}</p>
              </Reveal>
            ))}
          </div>

          <ul className="grid grid-cols-2 gap-3 sm:gap-4" aria-label="Our five services in photos">
            {homeServiceCards.map((c, i) => {
              const service = services.find((x) => x.slug === c.slug)!;
              return (
                <Reveal as="li" key={c.slug} delay={i * 0.08}>
                  <Link
                    href={serviceHref(c.slug)}
                    className={cn(
                      "group border-hard relative block overflow-hidden rounded-[1.5rem] shadow-hard-sm transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-sun hover:shadow-hard",
                      i < 2 ? "aspect-[4/5] sm:aspect-square" : "aspect-square sm:aspect-[4/3]",
                    )}
                  >
                    <Image
                      src={c.image.src}
                      alt={c.image.alt}
                      fill
                      sizes="(min-width: 1024px) 20rem, 46vw"
                      className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
                      style={{ objectPosition: c.image.position }}
                    />
                    <span aria-hidden className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ink/90 via-ink/50 to-transparent" />
                    <span className="absolute inset-x-3 bottom-3 flex items-center gap-2.5 font-display text-sm leading-tight font-extrabold text-white sm:inset-x-4 sm:bottom-4 sm:text-lg">
                      <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-sun text-ink transition-transform duration-500 ease-spring group-hover:-rotate-6 group-hover:scale-110 sm:size-10">
                        <ServiceIcon name={service.icon} className="size-4.5 sm:size-5" strokeWidth={2.2} />
                      </span>
                      {service.name}
                    </span>
                  </Link>
                </Reveal>
              );
            })}
            <Reveal as="li" delay={0.4} className="grid aspect-square place-items-center rounded-[1.5rem] border border-sun/40 bg-[radial-gradient(70%_70%_at_50%_45%,rgb(255_204_36/0.22),transparent_75%)] p-3 sm:aspect-[4/3]">
              <Image src="/images/logo-est-2024.webp" alt="Paw N Scoop logo, established 2024" width={800} height={812} sizes="12rem" className="h-auto w-[80%] sm:w-[62%]" />
            </Reveal>
          </ul>
        </div>

        <ol className="mt-16 grid gap-5 md:grid-cols-3">
          {growth.map((g, i) => (
            <Reveal as="li" key={g.label} delay={i * 0.12} className="relative flex flex-col gap-3 rounded-[1.75rem] border border-white/12 bg-ink-800 p-7 transition-colors hover:border-sun/60">
              <span className="flex items-center justify-between gap-3 text-sm font-bold text-sun">
                {g.label}
                {i < growth.length - 1 ? <ArrowRight className="size-5 max-md:rotate-90" aria-hidden /> : <PawIcon className="size-5" />}
              </span>
              <h3 className="text-2xl font-extrabold text-white md:text-3xl">{g.title}</h3>
              <p className="text-white/75">{g.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  );
}

const valueIcons: Record<string, LucideIcon | typeof PawIcon> = { clock: Clock, handshake: Handshake, message: MessageSquareText, search: Search, paw: PawIcon, pin: MapPin };

/** Mission statement, then the six values as tilting cards. */
export function MissionAndValues() {
  return (
    <>
      <Section theme="yellow" aria-labelledby="mission-title" className="overflow-hidden py-20 md:py-28">
        <div className="container-x grid items-center gap-10 lg:grid-cols-[1fr_auto] lg:gap-16">
          <div className="flex flex-col gap-7">
            <SectionHeading id="mission-title" eyebrow="Our mission" title={["Cleaner yards.", "Happier homes."]} titleClassName={H2} />
            <Reveal>
              <p className="border-l-4 border-sun pl-6 font-display text-[clamp(1.4rem,2.5vw,2.1rem)] leading-snug font-bold text-white">{about.mission}</p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="slogan-shimmer font-display text-xl font-extrabold md:text-2xl">{site.tagline}</p>
            </Reveal>
          </div>
          <Reveal className="mx-auto max-lg:hidden">
            <Mascot pose="waving" sizes="20rem" className="h-96" aria-hidden />
          </Reveal>
        </div>
      </Section>

      <Section theme="black" aria-labelledby="values-title" className="py-20 md:py-28">
        <div className="container-x">
          <SectionHeading id="values-title" eyebrow="What we stand for" title={["Values we", "won't scoop on."]} titleClassName={H2} className="mb-12" />
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {about.values.map((v, i) => {
              const Icon = valueIcons[v.icon];
              return (
                <Reveal as="li" key={v.title} delay={(i % 3) * 0.1} className="h-full">
                  <TiltCard max={5} className="rounded-[1.75rem]">
                    <div className="relative flex h-full flex-col gap-4 overflow-hidden rounded-[1.75rem] border border-white/12 bg-ink-800 p-7 transition-colors duration-300 group-hover:border-sun">
                      <span aria-hidden className="absolute -top-3 right-4 font-display text-[5.5rem] leading-none font-extrabold text-sun/10">
                        0{i + 1}
                      </span>
                      <span className="grid size-14 place-items-center rounded-2xl bg-sun text-ink transition-transform duration-500 ease-spring group-hover:-rotate-6 group-hover:scale-110">
                        <Icon className="size-7" aria-hidden />
                      </span>
                      <h3 className="text-2xl font-extrabold text-white">{v.title}</h3>
                      <p className="text-white/75">{v.body}</p>
                    </div>
                  </TiltCard>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </Section>
    </>
  );
}
