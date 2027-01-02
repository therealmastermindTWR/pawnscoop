/**
 * /locations: the service-areas page. Targets "service + El Paso, TX" coverage searches and sends
 * visitors to the dedicated service pages, which own pricing and detailed FAQs.
 * Community details live in lib/service-areas.ts.
 */
import { promo, serviceHref, site, stats } from "@/lib/content";
import { pickFaqs } from "@/lib/faqs";
import type { ServicePageConfig } from "./types";

const QUOTE = { kind: "booking", label: "Get My Free Quote" } as const;

export const locationsHub: ServicePageConfig = {
  slug: "locations",
  path: "/locations",
  breadcrumbParents: [],
  name: "Service Areas",

  seo: {
    title: "Pet Waste Removal & Turf Cleaning Service Areas | El Paso, TX",
    absoluteTitle: true,
    description:
      "Paw N Scoop provides pet waste removal, artificial turf cleaning, lawn care and yard cleanups throughout El Paso, TX and surrounding communities. Get a free quote!",
    ogImage: {
      src: "/images/og/service-areas-el-paso-county.jpg",
      width: 1200,
      height: 630,
      alt: "Paw N Scoop service areas in El Paso County, TX: pet waste removal, turf cleaning and yard care",
    },
  },

  hero: {
    eyebrow: "Service areas",
    h1: "Pet Waste Removal, Turf Cleaning & Yard Care in El Paso, TX",
    description:
      "Paw N Scoop provides professional pet waste removal, artificial turf cleaning, lawn maintenance, yard cleanups, and deodorizing services throughout El Paso County and surrounding communities.",
    primaryCta: QUOTE,
    secondaryCta: { kind: "link", href: "#service-areas", label: "Explore Our Service Areas" },
    trustNote: "Locally owned and operated in El Paso since 2024",
    compact: true,
    mascot: { pose: "sniffing", title: "Paw N Scoop's crowned schnauzer mascot" },
  },

  gallery: {
    heading: "Real Paw N Scoop Yard Transformations",
    intro: "Before-and-after photos from our own jobs.",
    layout: "grid",
    category: ["Artificial Turf Cleaning", "Pet Waste Removal", "Lawn Care", "Yard Cleanups"],
    categoryLinks: {
      "Pet Waste Removal": { href: serviceHref("poop-scooping"), label: "Dog poop scooping" },
      "Artificial Turf Cleaning": { href: serviceHref("artificial-turf-cleaning"), label: "Artificial turf cleaning" },
      "Lawn Care": { href: serviceHref("lawn-care"), label: "Lawn care" },
      "Yard Cleanups": { href: serviceHref("yard-cleanup"), label: "Yard cleanups" },
    },
  },

  reviews: {
    heading: `Rated ${stats.rating.toFixed(1)} by Paw N Scoop Customers`,
    intro: "Here's what customers mention most in their Google reviews.",
    keywords: ["turf", "lawn", "yard", "poop", "scoop", "el paso", "horizon", "socorro", "canutillo", "san elizario", "clint", "fabens"],
    fallbackHighlights: ["Always on time", "Great communication", "Kind & professional"],
  },

  faqs: {
    heading: "Service Area FAQs",
    // Written in lib/faqs.ts, shared with the main FAQ page.
    items: pickFaqs(
      "service-areas",
      "turf-included",
      "turf-urine-odor",
      "scoop-plans",
      "free-scoop",
      "combine-services",
      "request-quote",
      "area-not-listed",
    ),
  },

  finalCta: {
    heading: "Get a Cleaner Yard, Wherever You Are in El Paso County",
    body: "Tell us where you are and what your yard needs. One local crew handles all of it.",
    cta: QUOTE,
    secondaryCta: { kind: "phone", label: `Call ${site.phone}` },
  },

  schema: { serviceType: "Outdoor cleaning and yard care" },
};
