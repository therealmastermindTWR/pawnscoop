import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { MissionAndValues, StorySection } from "@/components/about/sections";
import { FlyBy } from "@/components/home/FlyBy";
import { Marquee } from "@/components/home/Marquee";
import { ReviewsSection } from "@/components/home/ReviewsSection";
import { FinalCtaSection } from "@/components/service-page/sections";
import { ServiceHero } from "@/components/service-page/ServiceHero";
import { JsonLd } from "@/components/ui/JsonLd";
import { about, promo, site, stats } from "@/lib/content";
import { getGoogleReviews } from "@/lib/google-reviews";
import { serviceAreas } from "@/lib/service-areas";
import { serviceMetadata } from "@/lib/service-pages";
import type { ServicePageConfig } from "@/lib/service-pages/types";

/**
 * /about: service-page hero and closing CTA around the company story. Copy lives in `about` (lib/content.ts).
 * There is no "Meet the owner" section yet: it needs real names, roles and photos from the owner.
 */
const config: ServicePageConfig = {
  slug: "about",
  path: "/about",
  breadcrumbParents: [],
  name: "About",
  seo: {
    title: "About Paw N Scoop | Local Turf Cleaning & Yard Care in El Paso",
    absoluteTitle: true,
    description:
      "Meet Paw N Scoop, your locally owned El Paso outdoor cleaning company specializing in pet waste removal, artificial turf cleaning, lawn care and yard cleanups.",
    ogImage: {
      src: "/images/og/about-paw-n-scoop-el-paso.jpg",
      width: 1200,
      height: 630,
      alt: "About Paw N Scoop: locally owned outdoor cleaning and yard care in El Paso, TX",
    },
  },
  hero: {
    eyebrow: "Locally owned. El Paso proud.",
    slogan: true,
    animateHeadline: true,
    h1: "Your Locally Owned Outdoor Cleaning & Yard Care Company in El Paso, TX",
    description: "We keep homes and commercial properties clean, fresh and ready to enjoy, from dog poop removal and artificial turf cleaning to full yard care.",
    primaryCta: { kind: "booking", label: "Get My Free Quote" },
    secondaryCta: { kind: "phone", label: `Call ${site.phone}` },
    showRating: true,
    image: {
      src: "/images/crew.webp",
      alt: "Paw N Scoop crew member's view on the job in an El Paso yard, with a scooper and two friendly dogs",
      width: 1200,
      height: 1600,
    },
    imageLabel: "On the job in El Paso",
    mascot: { pose: "celebrating", title: "Paw N Scoop's royal schnauzer mascot celebrating" },
  },
  finalCta: {
    heading: "Let Our Local Crew Take Care of Your Yard.",
    body: "Tell us what your yard needs and we'll send you a free quote.",
    cta: { kind: "booking", label: "Get My Free Quote" },
    secondaryCta: { kind: "phone", label: `Call or Text: ${site.phone}` },
    tertiaryCta: { kind: "link", href: "/contact", label: "Contact our crew" },
    slogan: true,
    note: promo.eligibility,
    mascot: "waving",
  },
  schema: { serviceType: "About" },
};

export const metadata: Metadata = serviceMetadata(config);

// Below-the-fold interactive sections are code-split (still server-rendered).
const WhyChooseUs = dynamic(() => import("@/components/home/WhyChooseUs").then((m) => m.WhyChooseUs));
const CustomerPromise = dynamic(() => import("@/components/home/Promise").then((m) => m.CustomerPromise));
const Services = dynamic(() => import("@/components/home/Services").then((m) => m.Services));
const ResidentialCommercial = dynamic(() => import("@/components/home/ResidentialCommercial").then((m) => m.ResidentialCommercial));
const BeforeAfter = dynamic(() => import("@/components/home/BeforeAfter").then((m) => m.BeforeAfter));
const Stats = dynamic(() => import("@/components/home/Stats").then((m) => m.Stats));
const Locations = dynamic(() => import("@/components/home/Locations").then((m) => m.Locations));

const areas = serviceAreas.map(({ slug, city, lat, lng, label, place }) => ({ slug, city, lat, lng, label, place }));

const url = `${site.url}/about`;
// Points at the one LocalBusiness entity (with the slogan) defined in app/layout.tsx.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": `${url}#webpage`,
      url,
      name: config.seo.title,
      description: config.seo.description,
      inLanguage: "en-US",
      isPartOf: { "@id": `${site.url}/#website` },
      about: { "@id": `${site.url}/#business` },
      mainEntity: { "@id": `${site.url}/#business` },
      primaryImageOfPage: `${site.url}${config.hero.image!.src}`,
      breadcrumb: { "@id": `${url}#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: "About", item: url },
      ],
    },
  ],
};

export default async function AboutPage() {
  const live = await getGoogleReviews();
  return (
    <>
      <JsonLd data={jsonLd} />
      <ServiceHero config={config} rating={{ value: live?.rating ?? stats.rating, count: live?.count ?? stats.reviewCount, url: live?.mapsUrl ?? site.googleProfileUrl }} />
      <StorySection />
      <Marquee />
      <MissionAndValues />
      <WhyChooseUs items={about.reasons} sub="What you get when you hire one local company for the whole yard." />
      <CustomerPromise />
      <Services eyebrow="What we do" title={["Five services.", "One local crew."]} sub="Pet waste removal and artificial turf cleaning lead the pack, with lawn care, cleanups and deodorizing to finish the job." />
      <ResidentialCommercial />
      <BeforeAfter showAll sub="Drag each slider to compare before and after." />
      <ReviewsSection />
      <Stats />
      <Locations
        areas={areas}
        title={["Proud to call", "El Paso home."]}
        sub="Desert gravel, natural grass, artificial turf or a dusty dog run: we know the yards around here. Find your community."
      />
      <FlyBy />
      <FinalCtaSection data={config.finalCta} />
    </>
  );
}
