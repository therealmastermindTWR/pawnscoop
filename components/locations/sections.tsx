/** /locations sections: the map + community cards, and the five services with turf cleaning featured. */
import { ArrowRight, Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { serviceHref, services, site, type ServiceSlug } from "@/lib/content";
import { areaHref, areaServiceHref, hasAreaPage, serviceAreas } from "@/lib/service-areas";
import { AreaExplorer, type AreaCard } from "./AreaExplorer";

const H2 = "text-[clamp(2rem,4vw,3.25rem)]";

const serviceLinkLabel: Record<ServiceSlug, string> = {
  "poop-scooping": "See poop scooping plans",
  "artificial-turf-cleaning": "See artificial turf cleaning",
  "lawn-care": "See lawn care",
  "yard-cleanup": "See yard cleanups",
  "disinfecting-deodorizing": "See deodorizing",
};

export function ServiceAreasSection() {
  const cards: AreaCard[] = serviceAreas.map((a) => ({
    ...a,
    serviceLink: { href: areaServiceHref(a), label: serviceLinkLabel[a.service] },
    ...(hasAreaPage(a.slug) && { pageHref: areaHref(a.slug) }),
  }));
  return (
    <Section theme="white" id="service-areas" aria-labelledby="areas-title" className="scroll-mt-20 py-12 md:py-20">
      <div className="container-x flex flex-col gap-8 md:gap-10">
        <SectionHeading
          id="areas-title"
          title="Communities We Serve in El Paso County"
          sub="All five services are available in every community below."
          titleClassName={H2}
          textMode="inline"
        />
        <AreaExplorer areas={cards} />
        <p className="text-white/75">
          Don&apos;t see your community? We serve {site.serviceArea}. Call{" "}
          <a href={site.phoneHref} className="font-bold text-white underline decoration-sun decoration-2 underline-offset-4">
            {site.phone}
          </a>{" "}
          and we&apos;ll tell you if we can reach you.
        </p>
        <details className="text-sm text-white/65">
          <summary className="w-fit cursor-pointer font-semibold underline underline-offset-4 hover:text-white">Community photo credits</summary>
          <p className="mt-3">These photos show local landmarks and scenery, not Paw N Scoop jobs. Resized and cropped to fit. Used under the licenses listed; the photographers don&apos;t endorse us.</p>
          <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
            {serviceAreas.map(({ slug, photo: { tag, credit } }) => (
              <li key={slug}>
                <a href={credit.source} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-white">
                  {tag}
                </a>{" "}
                by {credit.author},{" "}
                {credit.license ? (
                  <a href={credit.license.href} target="_blank" rel="license noopener noreferrer" className="underline underline-offset-2 hover:text-white">
                    {credit.license.name}
                  </a>
                ) : (
                  "public domain"
                )}
              </li>
            ))}
          </ul>
        </details>
      </div>
    </Section>
  );
}

const TURF = "artificial-turf-cleaning";
/** One photo per service; no photo is used twice in this section. */
const cardPhoto: Record<Exclude<ServiceSlug, typeof TURF>, { src: string; alt: string; position?: string }> = {
  "poop-scooping": { src: "/images/crew.webp", alt: "Paw N Scoop crew member with a scooper and bag, greeted by two dogs", position: "50% 35%" },
  "lawn-care": { src: "/images/lawn-mowing-el-paso-tx.webp", alt: "Freshly mowed side-yard lawn after Paw N Scoop lawn care" },
  "yard-cleanup": { src: "/images/front-yard-gravel-cleanup-el-paso.webp", alt: "Gravel parkway strip cleared of weeds and litter by Paw N Scoop" },
  "disinfecting-deodorizing": { src: "/images/outdoor-pet-odor-treatment-el-paso.webp", alt: "Paw N Scoop crew member spraying an outdoor pet odor treatment with a hose-end sprayer" },
};
const cardCopy: Record<Exclude<ServiceSlug, typeof TURF>, string> = {
  "poop-scooping": "Weekly, bi-weekly and monthly dog poop removal, plus one-time cleanups for yards that got out of hand. Every gate double-checked.",
  "lawn-care": "Mowing, edging and trimming that keeps grass neat, whether you need one visit or ongoing maintenance.",
  "yard-cleanup": "Weeds, leaves and debris cleared from front, back and side yards, with shrub trimming and general tidying.",
  "disinfecting-deodorizing": "Targeted odor treatments for turf and the outdoor spots your pets use most, applied as product labels direct.",
};

export function AreaServicesSection() {
  return (
    <Section theme="black" aria-labelledby="area-services-title" className="py-16 md:py-24">
      <div className="container-x flex flex-col gap-10">
        <SectionHeading
          id="area-services-title"
          title="Professional Outdoor Cleaning & Yard Care Across El Paso County"
          sub="Book one service or combine several in a single quote request."
          titleClassName={H2}
          textMode="inline"
        />
        <div className="grid gap-5 lg:grid-cols-2">
          <Link
            href={serviceHref(TURF)}
            className="group flex flex-col overflow-hidden rounded-[1.75rem] bg-sun text-ink"
          >
            <div className="relative aspect-[16/9] lg:aspect-auto lg:min-h-64 lg:flex-1">
              <Image
                src="/images/artificial-turf-cleaning-el-paso-tx.webp"
                alt="Backyard artificial turf in El Paso after a Paw N Scoop turf cleaning"
                fill
                sizes="(min-width: 1024px) 40rem, 92vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col gap-4 p-6 md:p-8">
              <h3 className="text-3xl font-extrabold md:text-4xl">Artificial Turf Cleaning</h3>
              <p className="text-lg">
                Artificial grass still collects dust, debris and pet residue. We clean it properly, so it looks better and smells fresher.
              </p>
              <ul className="flex flex-col gap-2 font-semibold">
                {[
                  "Pet odor removal treatments that target residue in the turf",
                  "Deep brushing to lift matted artificial grass fibers",
                  "Debris, pet waste and edge-weed removal as part of turf maintenance",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-2">
                    <Check className="mt-1 size-4 shrink-0" strokeWidth={3} aria-hidden /> {t}
                  </li>
                ))}
              </ul>
              <span className="flex items-center gap-1.5 font-bold underline decoration-2 underline-offset-4">
                Explore artificial turf cleaning <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </span>
            </div>
          </Link>

          <ul className="grid gap-5 sm:grid-cols-2">
            {services
              .filter((s) => s.slug !== TURF)
              .map((s) => {
                const photo = cardPhoto[s.slug as keyof typeof cardPhoto];
                return (
                  <li key={s.slug}>
                    <Link href={serviceHref(s.slug)} className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-white/12 bg-ink-800 transition-colors hover:border-sun/60">
                      <div className="relative aspect-[16/10]">
                        <Image
                          src={photo.src}
                          alt={photo.alt}
                          fill
                          sizes="(min-width: 1024px) 20rem, (min-width: 640px) 45vw, 92vw"
                          className="object-cover"
                          style={{ objectPosition: photo.position }}
                        />
                        <span className="absolute -bottom-5 left-5 grid size-11 place-items-center rounded-2xl bg-sun text-ink">
                          <ServiceIcon name={s.icon} className="size-5" />
                        </span>
                      </div>
                      <div className="flex flex-1 flex-col gap-2.5 p-5 pt-8">
                        <h3 className="text-xl font-extrabold text-white">{s.name}</h3>
                        <p className="text-white/75">{cardCopy[s.slug as keyof typeof cardCopy]}</p>
                        <span className="mt-auto flex items-center gap-1.5 pt-1 text-sm font-bold text-sun">
                          {serviceLinkLabel[s.slug]} <ArrowRight className="size-4 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden />
                        </span>
                      </div>
                    </Link>
                  </li>
                );
              })}
          </ul>
        </div>
        <p className="text-white/75">
          Manage an apartment community, HOA or business?{" "}
          <Link href="/commercial" className="font-bold text-white underline decoration-sun decoration-2 underline-offset-4">
            See commercial services
          </Link>
        </p>
      </div>
    </Section>
  );
}
