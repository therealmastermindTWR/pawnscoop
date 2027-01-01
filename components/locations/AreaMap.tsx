import { PawIcon } from "@/components/ui/Icons";
import type { ServiceArea } from "@/lib/service-areas";
import { cn } from "@/lib/utils";
import { COUNTY, I10, MAP, project, RIO_GRANDE } from "./map-geometry";

export type MapArea = Pick<ServiceArea, "slug" | "city" | "lat" | "lng" | "label">;

const labelSide = {
  left: "right-full top-1/2 mr-1 -translate-y-1/2",
  right: "left-full top-1/2 ml-1 -translate-y-1/2",
  top: "bottom-full left-1/2 mb-1 -translate-x-1/2",
};

/**
 * To-scale El Paso County map. Plain SVG and links: each marker jumps to its card on any device,
 * with or without JavaScript. `hrefBase` points the markers at another page's cards; `pulse` adds rings.
 */
type Props = { areas: MapArea[]; active: string | null; onActive: (slug: string | null) => void; hrefBase?: string; pulse?: boolean };

export function AreaMap({ areas, active, onActive, hrefBase = "", pulse }: Props) {
  return (
    <nav aria-label="Service area map" className="relative w-full overflow-hidden rounded-[1.75rem] border border-sun/35 bg-[#0c0c0c] shadow-hard-lg" style={{ aspectRatio: `${MAP.width} / ${MAP.height}` }}>
      <svg viewBox={`0 0 ${MAP.width} ${MAP.height}`} className="absolute inset-0 size-full" aria-hidden>
        <path d={COUNTY} fill="#242016" stroke="#FFCC24" strokeOpacity="0.55" strokeWidth="0.5" strokeLinejoin="round" />
        {/* Franklin Mountains ridge */}
        <path d="M26 5L29 9L28.5 16L31 23L30.5 31L33 39L31.5 45L28.5 41L27.5 32L25.5 24L26 15L24 9Z" fill="#FFCC24" fillOpacity="0.16" />
        <path d={I10} fill="none" stroke="#fff" strokeOpacity="0.3" strokeWidth="0.6" strokeDasharray="1.8 1.2" />
        <path d={RIO_GRANDE} fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="1" strokeLinejoin="round" strokeLinecap="round" />
        <g fill="#fff" fillOpacity="0.6" fontSize="2.7" fontWeight="600">
          <text x="97" y="2.7" textAnchor="end">New Mexico</text>
          <text x="22" y="76" textAnchor="middle">Mexico</text>
          <text x="31" y="12" fontSize="2.4">Franklin Mountains</text>
          <text x="90" y="95" fontSize="2.4">I-10</text>
          <text x="58" y="97" textAnchor="end" fontSize="2.4">Rio Grande</text>
        </g>
      </svg>

      <ul>
        {areas.map((a) => {
          const { x, y } = project(a.lat, a.lng);
          const on = active === a.slug;
          return (
            <li key={a.slug}>
              <a
                href={`${hrefBase}#${a.slug}`}
                onMouseEnter={() => onActive(a.slug)}
                onMouseLeave={() => onActive(null)}
                onFocus={() => onActive(a.slug)}
                onBlur={() => onActive(null)}
                className={cn("group absolute -translate-x-1/2 -translate-y-1/2 rounded-full outline-offset-4", on && "z-10")}
                style={{ left: `${x}%`, top: `${(y / MAP.height) * 100}%` }}
              >
                {pulse && <span aria-hidden className="animate-pulse-ring pointer-events-none absolute inset-0 rounded-full bg-sun/60" style={{ animationDelay: `${(a.lng * 37) % 2}s` }} />}
                <span
                  className={cn(
                    "relative grid size-7 place-items-center rounded-full border-2 border-ink bg-sun text-ink transition-transform duration-200 sm:size-9",
                    on && "scale-115 ring-2 ring-white",
                  )}
                >
                  <PawIcon className="size-4 sm:size-5" />
                </span>
                <span
                  className={cn(
                    "absolute rounded-full px-1.5 py-0.5 text-[0.6875rem] leading-tight font-bold whitespace-nowrap transition-colors sm:px-2 sm:text-sm",
                    labelSide[a.label],
                    on ? "bg-sun text-ink" : "bg-ink/75 text-white",
                  )}
                >
                  {a.city}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
