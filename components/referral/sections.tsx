import { ArrowRight, Crown, Gift, Mail, MessageSquareText, Phone } from "lucide-react";
import Link from "next/link";
import { ContactCard, type ContactCardData } from "@/components/contact/sections";
import { Mascot } from "@/components/mascot/Mascot";
import { CountUp } from "@/components/ui/CountUp";
import { PawIcon } from "@/components/ui/Icons";
import { QuoteButton } from "@/components/ui/QuoteButton";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { TiltCard } from "@/components/ui/TiltCard";
import { promo, referral, serviceHref, services, site, smsLink } from "@/lib/content";
import { RewardsExplorer } from "./RewardsExplorer";
import { SharePanel } from "./ShareTools";

const H2 = "text-[clamp(2.1rem,4.6vw,3.75rem)]";

export function ShareSection() {
  return (
    <Section theme="white" id="share" aria-labelledby="share-title" className="scroll-mt-16 py-16 md:py-24">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div className="flex flex-col gap-7">
          <SectionHeading
            id="share-title"
            eyebrow="Spread the word"
            title={["Share Paw N Scoop", "in seconds."]}
            sub="Send a friend our website with a message that's already written. Ask them to mention your name when they sign up, because that's how we know it was you."
            titleClassName={H2}
          />
          <div>
            <p className="mb-3 font-display font-extrabold">What you&apos;re recommending</p>
            <ul className="flex flex-wrap gap-2.5">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={serviceHref(s.slug)}
                    className="group flex min-h-11 items-center gap-2 rounded-full border border-white/15 bg-ink-800 py-1.5 pr-4 pl-1.5 text-sm font-bold text-white transition-colors hover:border-sun sm:text-base"
                  >
                    <span className="grid size-8 place-items-center rounded-full bg-sun text-ink transition-transform duration-500 ease-spring group-hover:-rotate-12">
                      <ServiceIcon name={s.icon} className="size-4" strokeWidth={2.3} />
                    </span>
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <Reveal>
          <SharePanel />
        </Reveal>
      </div>
    </Section>
  );
}

/** Six published milestones on a gold trail, with the lifetime reward as the crown at the end. */
export function RewardsJourney() {
  const path = referral.tiers.slice(0, -1);
  const top = referral.tiers.at(-1)!;
  return (
    <Section theme="yellow" id="rewards" aria-labelledby="rewards-title" className="scroll-mt-16 overflow-hidden py-20 md:py-28">
      <div className="container-x">
        <SectionHeading
          id="rewards-title"
          eyebrow="Reward milestones"
          title={["The more you refer,", "the more you earn."]}
          sub={`A referral counts once your friend has been a paying customer for at least ${referral.qualifyDays} days.`}
          titleClassName={H2}
          className="mb-12 md:mb-16"
        />
        <ol className="relative grid gap-4 lg:grid-cols-5 lg:gap-5">
          {/* trail: down the left on phones, across the top on desktop */}
          <span aria-hidden className="absolute top-8 bottom-8 left-8 w-1 rounded-full bg-gradient-to-b from-sun/30 to-sun lg:inset-x-10 lg:top-10 lg:bottom-auto lg:h-1 lg:w-auto lg:bg-gradient-to-r" />
          {path.map((t, i) => (
            <Reveal as="li" key={t.count} delay={i * 0.1} className="group relative flex items-stretch gap-4 lg:flex-col lg:gap-5">
              <span className="border-hard relative z-10 grid size-16 shrink-0 place-items-center self-center rounded-full bg-ink font-display text-2xl font-extrabold text-sun transition-[transform,background-color,color] duration-500 ease-spring group-hover:scale-110 group-hover:bg-sun group-hover:text-ink lg:size-20 lg:text-4xl">
                <CountUp value={t.count} duration={1.2} />
              </span>
              <div className="border-hard relative flex flex-1 flex-col justify-center gap-1.5 overflow-hidden rounded-[1.5rem] bg-sun p-5 text-ink shadow-hard-sm transition-[transform,box-shadow] duration-300 group-hover:-translate-y-1 group-hover:shadow-hard lg:min-h-48 lg:justify-end lg:p-6">
                <Gift aria-hidden className="absolute -top-3 -right-3 size-20 rotate-12 text-ink/10 transition-transform duration-700 group-hover:-rotate-6 group-hover:scale-110" />
                <p className="relative text-sm font-bold">{t.count === 1 ? "1 referral" : `${t.count} referrals`}</p>
                <h3 className="relative font-display text-2xl leading-tight font-extrabold">{t.reward}</h3>
              </div>
            </Reveal>
          ))}
        </ol>

        <Reveal className="mt-5">
          <TiltCard max={3} className="rounded-[2rem]">
            <div className="border-hard relative grid items-center gap-6 overflow-hidden rounded-[2rem] bg-[radial-gradient(70%_120%_at_85%_50%,rgb(255_204_36/0.35),transparent_70%)] bg-ink p-6 text-white shadow-hard-lg sm:grid-cols-[1fr_auto] md:p-10">
              <div className="flex flex-col items-start gap-4">
                <span className="flex items-center gap-3">
                  <span className="grid size-16 place-items-center rounded-2xl bg-sun text-ink">
                    <Crown className="size-9" strokeWidth={2.2} aria-hidden />
                  </span>
                  <span className="font-display text-xl font-extrabold text-sun md:text-2xl">
                    <CountUp value={top.count} duration={1.8} /> referrals
                  </span>
                </span>
                <h3 className="text-[clamp(2.3rem,6vw,5rem)] leading-[0.95] font-extrabold tracking-tight">{top.reward}</h3>
                <p className="max-w-xl text-lg text-white/80">Our royal reward, for customers who reach {top.count} qualifying referrals.</p>
              </div>
              <Mascot pose="celebrating" sizes="16rem" className="mx-auto h-48 sm:h-56 md:h-72" aria-hidden />
            </div>
          </TiltCard>
        </Reveal>

        <p className="border-hard mt-5 flex items-start gap-3 rounded-[1.5rem] bg-ink-800 p-5 text-lg font-semibold text-white">
          <Gift className="mt-0.5 size-6 shrink-0 text-sun" aria-hidden /> {referral.between}
        </p>
        <RewardsExplorer />
      </div>
    </Section>
  );
}

const notify: ContactCardData[] = [
  { icon: MessageSquareText, title: "Text Us", value: site.phone, body: "We'll start the message for you.", action: "Text about a referral", href: smsLink(referral.notifyMessage), className: "" },
  { icon: Phone, title: "Call Us", value: site.phone, body: `${site.hours[0].days}, ${site.hours[0].time}.`, action: "Call now", href: site.phoneHref, className: "" },
  {
    icon: Mail,
    title: "Email Us",
    value: site.email,
    body: "Questions about rewards are welcome too.",
    action: "Write an email",
    href: `mailto:${site.email}?subject=${encodeURIComponent("Referral")}&body=${encodeURIComponent(referral.notifyMessage)}`,
    className: "",
  },
];

export function NotifySection() {
  return (
    <Section theme="black" id="tell-us" aria-labelledby="notify-title" className="py-20 md:py-28">
      <div className="container-x flex flex-col gap-10">
        <SectionHeading
          id="notify-title"
          eyebrow="Tell us in advance"
          title={["Already referred someone?", "Let us know!"]}
          sub="A quick heads-up before your friend signs up means you're covered even if they forget to mention your name. Please get their OK before sharing their details."
          titleClassName={H2}
        />
        <ul className="grid gap-4 md:gap-5 lg:grid-cols-3">
          {notify.map((c, i) => (
            <ContactCard key={c.title} c={c} i={i} />
          ))}
        </ul>
      </div>
    </Section>
  );
}

export function RulesSection() {
  return (
    <Section theme="white" id="rules" aria-labelledby="rules-title" className="py-20 md:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading id="rules-title" eyebrow="Who qualifies" title={["Referral", "program rules."]} sub="Short, clear and the same for everyone." titleClassName={H2} />
        </div>
        <div className="flex flex-col gap-4">
          <ul className="flex flex-col gap-4">
            {referral.rules.map((r, i) => (
              <Reveal as="li" key={r} delay={i * 0.06} y={20} className="flex items-start gap-4 rounded-[1.25rem] border border-white/15 bg-ink-800 p-5 text-white transition-colors hover:border-sun/60 md:p-6">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-sun text-ink">
                  <PawIcon className="size-5" />
                </span>
                <span className="self-center text-lg">{r}</span>
              </Reveal>
            ))}
          </ul>
          <p className="text-white/75">Google reviews are always appreciated, but they&apos;re separate. They don&apos;t count as referrals and never earn rewards.</p>
        </div>
      </div>
    </Section>
  );
}

/** For the friend who was sent here, not the customer doing the sharing. */
export function FriendSection() {
  return (
    <Section theme="yellow" id="referred" aria-labelledby="friend-title" className="py-16 md:py-24">
      <div className="container-x">
        <div className="border-hard relative grid items-center gap-8 overflow-hidden rounded-[2rem] bg-sun p-6 text-ink shadow-hard-lg md:p-10 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
          <PawIcon aria-hidden className="absolute -right-10 -bottom-14 size-64 rotate-[-18deg] text-ink/[0.06]" />
          <div className="relative flex flex-col items-start gap-4">
            <h2 id="friend-title" className={`font-extrabold ${H2}`}>
              Did a friend send you?
            </h2>
            <p className="max-w-2xl text-lg">
              Welcome! Request a free quote for poop scooping, artificial turf cleaning, lawn care, yard cleanups or deodorizing, and mention your friend&apos;s name when you sign up.
            </p>
            <Link href="/services" className="group inline-flex items-center gap-2 font-display font-bold underline decoration-ink decoration-2 underline-offset-[6px]">
              Compare all five services <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </div>
          <div className="relative flex flex-col gap-4">
            <QuoteButton variant="dark" size="lg" className="w-full">
              Get My Free Quote
            </QuoteButton>
            <p className="text-sm font-semibold text-ink/80">{promo.eligibility} This offer is separate from referral rewards.</p>
          </div>
        </div>
      </div>
    </Section>
  );
}
