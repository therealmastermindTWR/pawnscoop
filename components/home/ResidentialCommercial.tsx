import { ArrowRight, Building2, Dog, Home, House, PawPrint, Store, Trees } from "lucide-react";
import Link from "next/link";
import { PawIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

const cards = [
  {
    icon: House,
    title: "Residential",
    body: "One-time visits or ongoing care for front, back and side yards across El Paso.",
    audiences: [
      { icon: Home, title: "Homeowners", body: "Lawn care, yard cleanups and turf cleaning" },
      { icon: PawPrint, title: "Pet owners", body: "Poop scooping, pet turf cleaning and odor treatments" },
    ],
    href: "/services",
    cta: "Explore home services",
    className: "bg-sun text-ink",
    chip: "bg-ink text-sun",
  },
  {
    icon: Building2,
    title: "Commercial",
    body: "Clean shared outdoor spaces, quoted for each property.",
    audiences: [
      { icon: Building2, title: "Apartment communities", body: "Dog areas, relief spots and shared green space" },
      { icon: Home, title: "Homeowners associations", body: "Common areas and community turf" },
      { icon: Store, title: "Dog-friendly businesses", body: "Patios and pet areas your customers use" },
      { icon: Trees, title: "Commercial outdoor spaces", body: "Lawn care, cleanups and deodorizing" },
    ],
    href: "/commercial",
    cta: "Explore commercial services",
    className: "bg-ink-800 text-white",
    chip: "bg-sun text-ink",
  },
];

/** Homepage "Residential & Commercial" section. */
export function ResidentialCommercial({ sub = "The same local crew and all five services, whether it's a backyard or a whole community." }: { sub?: string }) {
  return (
    <Section theme="white" aria-labelledby="res-com-title" className="py-20 md:py-28">
      <div className="container-x">
        <SectionHeading
          id="res-com-title"
          eyebrow="Who we serve"
          title={["Homes and", "commercial properties."]}
          sub={sub}
          className="mb-12"
        />
        <ul className="grid gap-5 lg:grid-cols-[1fr_1.35fr]">
          {cards.map(({ icon: Icon, title, body, audiences, href, cta, className, chip }, i) => (
            <Reveal as="li" key={title} delay={i * 0.1}>
              <Link
                href={href}
                className={`border-hard group relative flex h-full flex-col gap-5 overflow-hidden rounded-[2rem] p-6 shadow-hard transition-[transform,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-hard-lg md:p-9 ${className}`}
              >
                <Dog aria-hidden className="absolute -top-5 -right-5 size-36 opacity-[0.07] transition-transform duration-700 ease-out-expo group-hover:-rotate-12 group-hover:scale-125" />
                <span className="border-hard grid size-14 place-items-center rounded-2xl bg-white text-ink transition-transform duration-500 ease-spring group-hover:-rotate-6 group-hover:scale-110">
                  <Icon className="size-7" strokeWidth={2.2} aria-hidden />
                </span>
                <h3 className="text-4xl font-extrabold md:text-5xl">{title}</h3>
                <p className="max-w-md text-lg opacity-85">{body}</p>
                <ul className={audiences.length > 2 ? "grid gap-4 sm:grid-cols-2" : "grid gap-4"}>
                  {audiences.map((a) => (
                    <li key={a.title} className="flex items-start gap-3">
                      <span className={`grid size-9 shrink-0 place-items-center rounded-xl ${chip}`}>
                        <a.icon className="size-4.5" strokeWidth={2.3} aria-hidden />
                      </span>
                      <span className="flex flex-col">
                        <strong className="font-display text-lg leading-tight">{a.title}</strong>
                        <span className="text-sm opacity-80">{a.body}</span>
                      </span>
                    </li>
                  ))}
                </ul>
                <span className="mt-auto inline-flex items-center gap-2 pt-2 font-display text-lg font-bold">
                  <PawIcon className="size-4" /> {cta} <ArrowRight className="size-5 transition-transform group-hover:translate-x-1.5" aria-hidden />
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
}
