import type { Metadata } from "next";
import { Share2 } from "lucide-react";
import { FaqSection } from "@/components/home/FaqSection";
import { FlyBy } from "@/components/home/FlyBy";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Marquee } from "@/components/home/Marquee";
import { FriendSection, NotifySection, RewardsJourney, RulesSection, ShareSection } from "@/components/referral/sections";
import { HighFive } from "@/components/referral/HighFive";
import { CopyLinkButton } from "@/components/referral/ShareTools";
import { FinalCtaSection } from "@/components/service-page/sections";
import { ServiceHero } from "@/components/service-page/ServiceHero";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { referral, site, stats } from "@/lib/content";
import { pickFaqs } from "@/lib/faqs";
import { serviceMetadata } from "@/lib/service-pages";
import type { ServicePageConfig } from "@/lib/service-pages/types";

/** /refer-a-friend. Rewards, rules and messages come from `referral` in lib/content.ts; questions from lib/faqs.ts. */
const top = referral.tiers.at(-1)!;

const config: ServicePageConfig = {
  slug: "refer",
  path: "/refer-a-friend",
  breadcrumbParents: [],
  name: "Refer a Friend",
  seo: {
    title: "Refer a Friend & Earn Rewards in El Paso | Paw N Scoop",
    absoluteTitle: true,
    description:
      "Refer friends to Paw N Scoop in El Paso and earn exciting rewards, discounts, gift cards and eligible free poop-scooping services through our referral program.",
    ogImage: {
      src: "/images/og/refer-a-friend-paw-n-scoop.jpg",
      width: 1200,
      height: 630,
      alt: "Paw N Scoop referral program: Refer. Earn. Repeat. Pawsome Yards N Splendid Scoops",
    },
  },
  hero: {
    eyebrow: "Refer. Earn. Repeat.",
    slogan: true,
    animateHeadline: true,
    compact: true,
    h1: "Refer a Friend & Earn Rewards with Paw N Scoop",
    description: "Love your clean yard? Tell your friends, family and neighbors. The more people you refer, the bigger your rewards get.",
    primaryCta: { kind: "link", href: "#share", label: "Share Paw N Scoop" },
    secondaryCta: { kind: "link", href: "#rewards", label: "View Rewards" },
    promo: {
      title: "Work your way up to free scoops for life",
      terms: `That's the reward at ${top.count} qualifying referrals. A referral qualifies once your friend has been a paying customer for at least ${referral.qualifyDays} days.`,
    },
    art: <HighFive title="Paw N Scoop's crowned schnauzer giving a brown schnauzer friend a high five over a gold gift box" />,
  },
  finalCta: {
    heading: "Know Someone Who Could Use a Cleaner Yard?",
    body: "Send them our way, and ask them to mention your name.",
    cta: { kind: "link", href: "#share", label: "Share Paw N Scoop" },
    secondaryCta: { kind: "booking", label: "Referred? Get My Free Quote" },
    slogan: true,
    mascot: "waving",
  },
  schema: { serviceType: "Referral program" },
};

export const metadata: Metadata = serviceMetadata(config);

const faqs = pickFaqs("referral", "referral-qualify", "referral-credit", "referral-forgot", "referral-multiple", "referral-between", "referral-status", "referral-first-scoop").map((f) => {
  const links = f.links?.filter((l) => l.href !== "/refer-a-friend");
  return { ...f, links: links?.length ? links : undefined };
});

const url = `${site.url}/refer-a-friend`;
// No Offer markup: referral rewards aren't a product or service for sale.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: config.seo.title,
      description: config.seo.description,
      inLanguage: "en-US",
      isPartOf: { "@id": `${site.url}/#website` },
      about: { "@id": `${site.url}/#business` },
      breadcrumb: { "@id": `${url}#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: "Refer a Friend", item: url },
      ],
    },
  ],
};

export default function ReferPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <ServiceHero config={config} rating={{ value: stats.rating, count: stats.reviewCount, url: site.googleProfileUrl }} />
      <ShareSection />
      <Marquee words={["Refer", "Earn", "Repeat", site.tagline]} />
      <RewardsJourney />
      <HowItWorks
        steps={referral.steps}
        title={["How referrals", "work."]}
        sub="Three steps from sharing to rewards."
        iconSet="referral"
        cta={
          <Button href="#share" variant="sun" size="lg" magnetic icon={<Share2 className="size-5" aria-hidden />}>
            Share Paw N Scoop
          </Button>
        }
      />
      <NotifySection />
      <RulesSection />
      <FriendSection />
      <FaqSection items={faqs} id="refer-faq-title" title={["Referral", "questions."]} sub="How credit, milestones and rewards work." />
      <FlyBy />
      <FinalCtaSection data={config.finalCta}>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
          <CopyLinkButton tone="outline" />
          <p className="text-center font-semibold text-white/85 sm:text-left">
            Questions?{" "}
            <a href={site.phoneHref} className="font-bold text-white underline decoration-sun decoration-2 underline-offset-4">
              Call
            </a>{" "}
            or{" "}
            <a href={site.smsHref} className="font-bold text-white underline decoration-sun decoration-2 underline-offset-4">
              text
            </a>{" "}
            {site.phone}
          </p>
        </div>
      </FinalCtaSection>
    </>
  );
}
