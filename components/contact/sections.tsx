import { ArrowRight, ArrowUpRight, Camera, Clock, FileText, Mail, MapPin, MessageSquareText, Phone, UserRound, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { Mascot } from "@/components/mascot/Mascot";
import { Button } from "@/components/ui/Button";
import { PawIcon } from "@/components/ui/Icons";
import { QuoteButton } from "@/components/ui/QuoteButton";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { photoEstimateText, serviceHref, services, site, smsLink } from "@/lib/content";

const H2 = "text-[clamp(2.1rem,4.6vw,3.75rem)]";

export type ContactCardData = { icon: LucideIcon; title: string; value?: string; body: string; action: string; href: string; external?: boolean; className: string };

const cards: ContactCardData[] = [
  { icon: Phone, title: "Call Us", value: site.phone, body: "Talk it through with our local team.", action: "Call now", href: site.phoneHref, className: "lg:col-span-2" },
  { icon: MessageSquareText, title: "Text Us", value: site.phone, body: "Quick questions and yard photos welcome.", action: "Send a text", href: site.smsHref, className: "lg:col-span-2" },
  { icon: Mail, title: "Email Us", value: site.email, body: "For general questions, any time.", action: "Write an email", href: `mailto:${site.email}`, className: "sm:col-span-2" },
  {
    icon: UserRound,
    title: "Already a Paw N Scoop Customer?",
    body: "Log in to our client portal to manage appointments and pay invoices.",
    action: "Client Login",
    href: site.clientLoginUrl,
    external: true,
    className: "sm:col-span-2 lg:col-span-3",
  },
  {
    icon: MapPin,
    title: "View Service Areas",
    body: "See whether we come to your part of El Paso County.",
    action: "Find your community",
    href: "/locations",
    className: "sm:col-span-2 lg:col-span-3",
  },
];

export function ContactCard({ c, i }: { c: ContactCardData; i: number }) {
  const Icon = c.icon;
  const cls =
    "group border-hard relative flex h-full flex-col gap-3 overflow-hidden rounded-[1.75rem] bg-ink-800 p-6 text-white transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-sun hover:shadow-hard md:p-7";
  const inner = (
    <>
      <PawIcon aria-hidden className="absolute -right-5 -bottom-7 size-28 rotate-[-18deg] text-sun/[0.06] transition-transform duration-700 group-hover:rotate-0 group-hover:scale-110" />
      <span className="flex items-center gap-3.5">
        <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-sun text-ink transition-transform duration-500 ease-spring group-hover:-rotate-6 group-hover:scale-110">
          <Icon className="size-6" strokeWidth={2.2} aria-hidden />
        </span>
        <h3 className="text-xl leading-tight font-extrabold md:text-2xl">{c.title}</h3>
      </span>
      {c.value && <span className="font-display text-lg font-bold whitespace-nowrap text-sun min-[400px]:text-xl">{c.value}</span>}
      <span className="text-white/75">{c.body}</span>
      <span className="mt-auto flex items-center gap-2 pt-2 font-display font-bold underline decoration-sun decoration-2 underline-offset-[6px]">
        {c.action}
        {c.external ? (
          <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
        ) : (
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
        )}
      </span>
      {c.external && <span className="sr-only"> (opens in a new tab)</span>}
    </>
  );
  return (
    <Reveal as="li" delay={(i % 3) * 0.08} y={24} className={c.className}>
      {c.href.startsWith("/") ? (
        <Link href={c.href} className={cls}>
          {inner}
        </Link>
      ) : (
        <a href={c.href} {...(c.external && { target: "_blank", rel: "noopener noreferrer" })} className={cls}>
          {inner}
        </a>
      )}
    </Reveal>
  );
}

/** Quote request (Jobber) first, then every other way to reach the company. */
export function ContactOptions() {
  return (
    <Section theme="white" id="contact-options" aria-labelledby="contact-title" className="py-14 md:py-20">
      <div className="container-x flex flex-col gap-10">
        <SectionHeading id="contact-title" eyebrow="Get in touch" title="Pick what works for you." titleClassName={H2} />
        <ul className="grid gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-6">
          <Reveal as="li" y={24} className="sm:col-span-2 lg:col-span-6">
            <div className="border-hard relative grid gap-7 overflow-hidden rounded-[2rem] bg-sun p-6 text-ink shadow-hard md:p-9 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-12">
              <PawIcon aria-hidden className="absolute -top-10 -right-8 size-52 rotate-12 text-ink/[0.06]" />
              <div className="relative flex flex-col items-start gap-4">
                <span className="grid size-14 place-items-center rounded-2xl bg-ink text-sun">
                  <FileText className="size-7" strokeWidth={2.2} aria-hidden />
                </span>
                <h3 className="text-3xl font-extrabold md:text-4xl">Request a Free Quote</h3>
                <p className="max-w-xl text-lg">
                  Choose one service or several in our online form and tell us about your yard. It takes a couple of minutes, and it&apos;s open 24/7.
                </p>
                <QuoteButton variant="dark" size="lg" magnetic className="w-full sm:w-auto">
                  Get My Free Quote
                </QuoteButton>
                <p className="text-sm font-semibold text-ink/80">A request isn&apos;t a booking. We&apos;ll review it and confirm the price with you before anything is scheduled.</p>
              </div>
              <div className="relative">
                <p className="mb-3 font-display font-extrabold">What you can request</p>
                <ul className="flex flex-col gap-2">
                  {services.map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={serviceHref(s.slug)}
                        className="group/s flex items-center gap-3 rounded-2xl bg-ink px-3 py-2.5 font-semibold text-white transition-transform duration-300 hover:translate-x-1"
                      >
                        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-sun text-ink">
                          <ServiceIcon name={s.icon} className="size-4.5" strokeWidth={2.2} />
                        </span>
                        {s.name}
                        <ArrowRight className="ml-auto size-4 text-sun transition-transform group-hover/s:translate-x-0.5" aria-hidden />
                      </Link>
                    </li>
                  ))}
                </ul>
                {/* Matches how the Jobber form groups services (checked Jan 2027). Remove once it lists all five. */}
                <p className="mt-3 text-sm font-semibold text-ink/80">On the form, lawn care is under Yard Cleanup and deodorizing is under Professional Turf Cleaning.</p>
              </div>
            </div>
          </Reveal>
          {cards.map((c, i) => (
            <ContactCard key={c.title} c={c} i={i} />
          ))}
        </ul>
        <dl className="flex flex-col gap-x-8 gap-y-2 text-white/85 sm:flex-row sm:flex-wrap">
          {site.hours.map((h, i) => (
            <div key={h.days} className="flex items-center gap-2.5">
              {i === 0 ? <Clock className="size-5 shrink-0 text-sun" aria-hidden /> : <FileText className="size-5 shrink-0 text-sun" aria-hidden />}
              <dt>{h.days}:</dt>
              <dd className="font-bold text-white">{h.time}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}

const photoTips = [
  { title: "The whole area", body: "Step back so we can see the full yard, lawn or turf." },
  { title: "The trouble spots", body: "Get closer to weeds, debris, stains or heavy pet areas." },
  { title: "What you need", body: "Tell us which services you're interested in." },
];

/** "Text us photos" prompt. The button only opens the visitor's messaging app; nothing is uploaded or sent from the site. */
export function PhotoEstimate() {
  return (
    <Section theme="yellow" id="send-photos" aria-labelledby="photos-title" className="overflow-hidden py-20 md:py-28">
      <div className="container-x grid items-center gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
        <div className="flex flex-col items-start gap-7">
          <SectionHeading
            id="photos-title"
            eyebrow="Free photo estimate"
            title={["Send us pictures", "of your yard."]}
            sub="Not sure where to start? Text us a few pictures of your yard or artificial turf, tell us which services you're interested in, and we'll help you with a free estimate."
            titleClassName={H2}
          />
          <ol className="grid w-full gap-4 sm:grid-cols-3">
            {photoTips.map((t, i) => (
              <Reveal as="li" key={t.title} delay={i * 0.1} y={24} className="flex flex-col gap-1.5 rounded-[1.25rem] border border-white/12 bg-ink-800 p-5">
                <span className="font-display text-sm font-extrabold text-sun">{i + 1}</span>
                <h3 className="text-lg font-extrabold text-white">{t.title}</h3>
                <p className="text-sm text-white/75">{t.body}</p>
              </Reveal>
            ))}
          </ol>
          <div className="flex w-full flex-col gap-3">
            <Button href={smsLink(photoEstimateText)} variant="sun" size="lg" magnetic className="w-full sm:w-auto sm:self-start" icon={<MessageSquareText className="size-5" aria-hidden />}>
              Text Us Your Photos
            </Button>
            <p className="text-sm text-white/75">Opens your messaging app. Add your pictures and press send when you&apos;re ready. On a computer? Text {site.phone} from your phone.</p>
          </div>
        </div>

        <Reveal className="relative mx-auto w-full max-w-md pb-40 sm:pb-48">
          <div className="border-hard flex flex-col gap-3 rounded-[2rem] rounded-br-md bg-sun p-6 text-ink shadow-hard-lg md:p-7">
            <p className="flex items-center gap-2 text-sm font-bold">
              <Camera className="size-5" aria-hidden /> We&apos;ll start the message for you
            </p>
            <p className="font-display text-xl leading-snug font-bold">&ldquo;{photoEstimateText}&rdquo;</p>
          </div>
          <Mascot pose="waving" sizes="14rem" className="absolute right-2 bottom-0 h-44 sm:h-52" aria-hidden />
        </Reveal>
      </div>
    </Section>
  );
}
