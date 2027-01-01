import { CalendarCheck, Repeat } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const options = [
  {
    icon: CalendarCheck,
    title: "One-time service",
    body: "Need a reset? Book a single yard cleanup, turf cleaning, lawn mowing, deodorizing treatment or Platinum Rescue pet waste cleanup.",
  },
  {
    icon: Repeat,
    title: "Recurring service",
    body: "Dog poop scooping runs weekly, bi-weekly or monthly. For any other service, tell us how often you'd like it and we'll confirm the schedule and price.",
  },
];

/** One-time vs. recurring, shown under "How it works" on the homepage. */
export function ServiceOptions() {
  return (
    <ul className="mx-auto mt-16 grid max-w-5xl gap-5 md:mt-20 md:grid-cols-2">
      {options.map(({ icon: Icon, title, body }, i) => (
        <Reveal as="li" key={title} delay={i * 0.1}>
          <div className="group flex h-full items-start gap-4 rounded-[1.75rem] border border-white/15 bg-ink-800 p-6 transition-colors duration-300 hover:border-sun md:p-7">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-sun text-ink transition-transform duration-500 ease-spring group-hover:-rotate-12 group-hover:scale-110">
              <Icon className="size-6" strokeWidth={2.2} aria-hidden />
            </span>
            <div className="flex flex-col gap-2">
              <h3 className="text-2xl font-extrabold text-white">{title}</h3>
              <p className="text-white/75">{body}</p>
            </div>
          </div>
        </Reveal>
      ))}
    </ul>
  );
}
