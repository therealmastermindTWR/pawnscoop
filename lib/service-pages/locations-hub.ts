/**
 * /locations: the service-areas page. Targets "service + El Paso, TX" coverage searches and sends
 * visitors to the dedicated service pages, which own pricing and detailed FAQs.
 * Community details live in lib/service-areas.ts.
 */
import { promo, serviceHref, site, stats } from "@/lib/content";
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
    items: [
      {
        q: "What areas does Paw N Scoop serve?",
        a: "We serve El Paso, TX and surrounding areas throughout El Paso County, including West, East and Northeast El Paso, Horizon City, Socorro, Canutillo, San Elizario, Clint and Fabens.",
      },
      {
        q: "Do you offer artificial turf cleaning in El Paso?",
        a: "Yes. Artificial turf cleaning is one of our main services. We remove debris and pet residue, deep-brush the fibers and apply a deodorizing treatment. Each job gets a free custom quote based on the size and condition of your turf.",
        links: [{ href: serviceHref("artificial-turf-cleaning"), label: "Artificial turf cleaning" }],
      },
      {
        q: "Can you help remove pet odors from artificial grass?",
        a: "Yes. We clear pet waste and residue, brush the turf and apply a treatment that targets pet odors instead of masking them. How much the smell improves depends on how much residue has built up, and turf that dogs use every day may need regular cleaning.",
        links: [{ href: serviceHref("disinfecting-deodorizing"), label: "Deodorizing treatments" }],
      },
      {
        q: "Do you offer recurring pet waste removal?",
        a: `Yes, weekly, bi-weekly or monthly. ${promo.eligibility}`,
        links: [{ href: serviceHref("poop-scooping"), label: "Poop scooping plans and pricing" }],
      },
      {
        q: "Do you provide lawn care and yard cleanups?",
        a: "Yes. Lawn care covers mowing, edging and trimming. Yard cleanups cover weeds, leaves, debris and shrub trimming. You can request both in the same quote.",
        links: [
          { href: serviceHref("lawn-care"), label: "Lawn care" },
          { href: serviceHref("yard-cleanup"), label: "Yard cleanups" },
        ],
      },
      {
        q: "How do I request a free quote?",
        a: `Use our online request form, or call or text ${site.phone}. Select the services you want and tell us about your yard. Photos help us quote accurately.`,
      },
      {
        q: "What if my neighborhood is not listed?",
        a: `We may still be able to reach you. The neighborhoods on this page are examples, not a full list. Call or text ${site.phone} with your address and we'll confirm.`,
      },
    ],
  },

  finalCta: {
    heading: "Get a Cleaner Yard, Wherever You Are in El Paso County",
    body: "Tell us where you are and what your yard needs. One local crew handles all of it.",
    cta: QUOTE,
    secondaryCta: { kind: "phone", label: `Call ${site.phone}` },
  },

  schema: { serviceType: "Outdoor cleaning and yard care" },
};
