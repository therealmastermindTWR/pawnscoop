/** Homepage-only copy: search metadata and FAQs. Shared facts (services, promo, stats) live in lib/content.ts. */
import { promo, serviceHref, site } from "@/lib/content";
import type { Faq } from "@/lib/service-pages/types";

export const homeSeo = {
  title: "Pet Waste Removal & Turf Cleaning El Paso, TX | Paw N Scoop",
  description:
    "Professional pet waste removal, artificial turf cleaning, lawn care, yard cleanups and deodorizing in El Paso, TX. Request your free quote today.",
  ogImage: {
    url: "/images/og/paw-n-scoop-el-paso.jpg",
    width: 1200,
    height: 630,
    alt: "Paw N Scoop: Pawsome Yards N Splendid Scoops. Pet waste removal, turf cleaning and yard care in El Paso, TX",
  },
};

const turf = serviceHref("artificial-turf-cleaning");

export const homeFaqs: Faq[] = [
  {
    q: "What does artificial turf cleaning include?",
    a: "We remove pet waste and loose debris, deep-brush the turf to lift matted fibers and loosen trapped residue, then apply a sanitizing and deodorizing treatment with turf-safe products. Weeds along the edges are treated if needed.",
    links: [{ href: turf, label: "Artificial turf cleaning" }],
  },
  {
    q: "Can you help with pet urine odors on artificial grass?",
    a: "Yes. We clean out pet residue, brush the turf and apply a deodorizing treatment that targets odors at the source instead of masking them. How much the smell improves depends on how much residue has built up, and turf with heavy daily use may need regular cleaning to stay fresh.",
    links: [{ href: serviceHref("disinfecting-deodorizing"), label: "Disinfecting & deodorizing" }],
  },
  {
    q: "Can I book turf cleaning without recurring poop scooping?",
    a: "Yes. Artificial turf cleaning is its own service, and you don't need a scooping plan to book it. If you'd like both, you can request them together.",
  },
  {
    q: "How often should artificial turf be professionally cleaned?",
    a: "It depends on how many pets use the turf and how much sun and traffic it gets. Turf that dogs use every day usually needs cleaning more often than decorative turf. Request a quote and we'll recommend a schedule for your yard.",
  },
  {
    q: "How much does dog poop scooping cost?",
    a: "Weekly Deluxe is $25 per week, Bi-Weekly Elite is $42 per visit and Monthly Prestige is $75 per visit. One-time Platinum Rescue cleanups start at $55. Our other services are quoted for your property.",
    links: [{ href: serviceHref("poop-scooping"), label: "Poop scooping plans" }],
  },
  { q: "Is the first scoop really free?", a: promo.eligibility },
  {
    q: "Can I combine multiple services?",
    a: "Yes. Select as many services as you need in one quote request and we'll put together a plan for your yard.",
    links: [{ href: "/services", label: "Compare all services" }],
  },
  {
    q: "Do you offer one-time and recurring services?",
    a: "Yes. Dog poop scooping is available weekly, bi-weekly, monthly or as a one-time cleanup. For turf cleaning, lawn care, yard cleanups and deodorizing, tell us whether you'd like a single visit or a repeat schedule and we'll confirm availability and pricing.",
  },
  {
    q: "Do you service commercial properties?",
    a: "Yes. All five services are available for apartment communities, homeowners associations, dog-friendly businesses and other commercial outdoor spaces. Commercial work is quoted per property.",
    links: [{ href: "/commercial", label: "Commercial services" }],
  },
  {
    q: "Which areas of El Paso County do you serve?",
    a: "We serve West, East and Northeast El Paso, Horizon City, Socorro, Canutillo, San Elizario, Clint, Fabens and surrounding areas throughout El Paso County.",
    links: [{ href: "/locations", label: "See the service area map" }],
  },
  {
    q: "How do I request a free quote?",
    a: `Tap Get My Free Quote, choose the services you want and tell us about your yard. You can also call or text ${site.phone}. Requesting a quote is free, and we'll confirm the price before scheduling.`,
  },
];
