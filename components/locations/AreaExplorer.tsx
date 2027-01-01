"use client";

import { ArrowRight, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { QuoteButton } from "@/components/ui/QuoteButton";
import type { ServiceArea } from "@/lib/service-areas";
import { cn } from "@/lib/utils";
import { AreaMap } from "./AreaMap";

/** `serviceLink` and `pageHref` are resolved on the server so the registries stay out of the client bundle. */
export type AreaCard = ServiceArea & { serviceLink: { href: string; label: string }; pageHref?: string };

/** Map + community cards, kept in sync: pointing at or focusing one highlights the other. */
export function AreaExplorer({ areas }: { areas: AreaCard[] }) {
  const [hovered, setHovered] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const active = hovered ?? selected;

  // Keep the chosen community highlighted after any /locations#<slug> link (map, header, footer, another page).
  useEffect(() => {
    const pick = (hash: string) => {
      const slug = hash.slice(1);
      if (areas.some((a) => a.slug === slug)) setSelected(slug);
    };
    pick(window.location.hash);
    const onHash = () => pick(window.location.hash);
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.("a");
      if (link?.hash && link.pathname === window.location.pathname) pick(link.hash);
    };
    window.addEventListener("hashchange", onHash);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("hashchange", onHash);
      document.removeEventListener("click", onClick);
    };
  }, [areas]);

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[1fr_1.25fr] lg:gap-10">
      <div className="flex flex-col gap-3 lg:sticky lg:top-28">
        <AreaMap areas={areas} active={active} onActive={setHovered} />
        <p className="text-sm text-white/70">Select a community to see its details. Markers show the general area, not the exact limits of our service.</p>
      </div>

      <ul className="grid gap-4 sm:grid-cols-2">
        {areas.map((a) => (
          <li
            key={a.slug}
            id={a.slug}
            onMouseEnter={() => setHovered(a.slug)}
            onMouseLeave={() => setHovered(null)}
            className={cn(
              "grid scroll-mt-28 grid-cols-[5.5rem_1fr] content-start gap-x-4 gap-y-3 rounded-[1.5rem] border bg-ink-800 p-4 transition-colors duration-200 sm:flex sm:flex-col sm:gap-4",
              active === a.slug ? "border-sun" : "border-white/12",
            )}
          >
            <div className="relative aspect-square overflow-hidden rounded-2xl bg-ink sm:aspect-[16/9]">
              <Image
                src={a.photo.src}
                alt={a.photo.alt}
                fill
                sizes="(min-width: 1024px) 24rem, (min-width: 640px) 45vw, 6rem"
                className="object-cover"
                style={{ objectPosition: a.photo.position }}
              />
              <span className="absolute bottom-2 left-2 hidden rounded-full bg-ink/80 px-2.5 py-0.5 text-xs font-semibold text-white sm:block">{a.photo.tag}</span>
            </div>
            <div className="self-center sm:self-auto">
              <h3 className="text-2xl font-extrabold text-white">{a.city}</h3>
              <p className="mt-1 flex items-start gap-1.5 text-sm font-semibold text-sun">
                <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden /> {a.place}
              </p>
            </div>
            <div className="col-span-2 flex flex-1 flex-col items-start gap-3">
              <p className="text-white/80">{a.description}</p>
              {a.neighborhoods && (
                <p className="text-sm text-white/70">
                  <strong className="text-white">Including:</strong> {a.neighborhoods.join(", ")}
                </p>
              )}
              <div className="mt-auto flex flex-col items-start gap-3 pt-1">
                <QuoteButton size="sm" variant="sun">
                  Free Quote in {a.city}
                </QuoteButton>
                <Link href={a.pageHref ?? a.serviceLink.href} className="group flex items-center gap-1.5 text-sm font-bold text-white underline decoration-sun decoration-2 underline-offset-4">
                  {a.pageHref ? `More about ${a.city} service` : a.serviceLink.label}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </Link>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
