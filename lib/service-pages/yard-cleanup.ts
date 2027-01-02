/**
 * /services/yard-cleanup: master-template config.
 * Primary keyword: "yard cleanup El Paso, TX". Secondary: backyard cleanup El Paso, weed removal El Paso,
 * overgrown yard cleanup, one-time yard cleanup, leaf and debris removal, shrub trimming El Paso,
 * residential yard cleanup, seasonal yard cleanup.
 *
 * Cannibalization guard: this page is about RESETTING a yard (weeds, leaves, debris, shrubs,
 * branches). Mowing belongs to /services/lawn-care; dog waste belongs to /services/poop-scooping.
 * Both are linked as add-ons, never targeted here.
 *
 * Facts come from lib/content.ts (verified inclusions, process, use cases incl. move-in/out and
 * listing, Platinum Rescue, "call or text", guarantee). Yard cleanups are quoted per job.
 * NOT claimed: dog waste removal (separate service), junk hauling, tree removal, hazardous waste,
 * landscaping, chemical weed treatments, mowing, or disposal terms (unconfirmed).
 */
import {
  BadgeCheck,
  Building2,
  CalendarCheck,
  Camera,
  ClipboardCheck,
  Droplets,
  Leaf,
  MapPin,
  MessageCircle,
  Scissors,
  Search,
  Shovel,
  Sprout,
  TreeDeciduous,
  Wind,
  Wrench,
} from "lucide-react";
import { policies, serviceHref, site, stats } from "@/lib/content";
import { pickFaqs } from "@/lib/faqs";
import type { ServicePageConfig } from "./types";

const QUOTE = { kind: "booking", label: "Get My Free Yard Cleanup Quote" } as const;
const CALL = { kind: "phone", label: `Call ${site.phone}` } as const;

export const yardCleanupPage: ServicePageConfig = {
  slug: "yard-cleanup",
  name: "Yard Cleanups",

  seo: {
    title: "Yard Cleanup & Weed Removal in El Paso, TX | Paw N Scoop",
    absoluteTitle: true,
    description:
      "Professional yard cleanups in El Paso, TX. Weed removal, leaf and debris cleanup, shrub trimming and backyard refreshes. Request your free estimate.",
    ogImage: {
      src: "/images/og/yard-cleanup-el-paso.jpg",
      width: 1200,
      height: 630,
      alt: "Paw N Scoop yard cleanup and weed removal in El Paso, TX: before and after photos of a weedy gravel strip cleared",
    },
  },

  hero: {
    eyebrow: "Yard cleanup & weed removal",
    h1: "Professional Yard Cleanup & Weed Removal in El Paso, TX",
    description:
      "Transform your neglected outdoor space with professional weed removal, leaf and debris cleanup, shrub trimming and complete backyard refreshes. Paw N Scoop helps El Paso homeowners reclaim their outdoor spaces.",
    primaryCta: QUOTE,
    secondaryCta: CALL,
    showRating: true,
    image: {
      src: "/images/front-yard-gravel-cleanup-el-paso.webp",
      width: 500,
      height: 375,
      alt: "Gravel parkway strip in El Paso cleared of weeds and litter after a Paw N Scoop yard cleanup",
    },
    imageShape: "landscape",
    imageLabel: "Cleaned up by Paw N Scoop",
    mascot: { pose: "celebrating", title: "Paw N Scoop's crowned schnauzer mascot celebrating a clean yard" },
  },

  overview: {
    heading: "Professional Backyard Cleanup Services in El Paso",
    paragraphs: [
      "Yards in El Paso get away from you fast. Spring winds blow leaves, trash and debris into corners and along fences, weeds push up through gravel and rock landscaping, and shrubs grow into walkways. Before long, the yard is somewhere you avoid instead of somewhere you enjoy.",
      "A Paw N Scoop yard cleanup tackles that buildup in one visit. We pull weeds, rake up leaves and debris, trim overgrown bushes and shrubs, remove light branches and finish by blowing off your walkways and driveway, so the whole property looks clean, not just the backyard.",
      "Every cleanup is quoted for your yard and the work is agreed before we schedule. Once the yard is reset, recurring services like lawn mowing and dog poop removal can help keep it that way.",
    ],
    highlights: {
      heading: "Who we help",
      items: [
        { title: "Overgrown yards", body: "Weeds, leaves and overgrowth that have taken over the yard." },
        { title: "Busy families", body: "Get your weekends back instead of spending them pulling weeds." },
        { title: "Pet owners", body: "Clear the clutter so the yard is nicer for pets to run around. Add poop removal in the same quote." },
        { title: "Landlords & rentals", body: "Get a rental property's yard ready between tenants." },
        { title: "Moving in or out", body: "A clean yard for move-in day, or to leave the place right." },
        { title: "Realtors & home sellers", body: "Better curb appeal before listing photos and showings." },
        { title: "Outdoor gatherings", body: "A guest-ready backyard before a party or family event." },
        { title: "Seasonal cleanups", body: "A reset when the seasons change and debris piles up." },
      ],
    },
  },

  quote: {
    heading: "Yard Cleanup Pricing & Free Estimates",
    intro:
      "No two yard cleanups are the same, so every cleanup gets a free custom estimate. We confirm exactly what's included before we schedule, so you know what you're paying for.",
    factorsHeading: "What goes into your estimate",
    factors: [
      "Total yard size",
      "Current yard condition",
      "Amount of weeds and overgrowth",
      "Volume of leaves and debris",
      "Shrub and bush trimming needed",
      "Accessibility of the areas",
      "Labor and equipment needed",
      "Disposal needs, where applicable",
    ],
    options: [
      { title: "One-time yard cleanup", cadence: "Single visit", body: "A complete reset for neglected or overgrown yards: weeds, leaves, debris, trimming and blow-off." },
      { title: "Seasonal cleanup", cadence: "When you need it", body: "Clear out what the wind, leaves and weeds left behind when the seasons change." },
      { title: "Move & listing cleanups", cadence: "Before a big day", body: "Move-in, move-out, rental turnover or pre-listing cleanups for better curb appeal." },
      { title: "Upkeep afterward", cadence: "Optional", body: "Keep it clean with recurring dog poop removal, and ask about lawn mowing schedules in your quote." },
    ],
    photoTip: {
      title: "Send photos for a personalized estimate",
      body: `Text photos of every area that needs attention (front, back and side yards) to ${site.phone}, or mention them in your quote request. We'll review them and confirm the scope of work with you.`,
      cta: { kind: "sms", label: "Text Us Yard Photos" },
    },
    footnote: "The free first scoop offer applies only to new recurring dog poop removal plans, not to yard cleanups.",
  },

  inclusions: {
    heading: "What's Included in Our Yard Cleanup Services?",
    intro: "Your estimate spells out which of these your cleanup includes. Here's what each one means.",
    items: [
      { icon: Sprout, title: "Weed removal", body: "Weeds pulled from gravel, rock and landscaped areas where needed." },
      { icon: Leaf, title: "Leaf cleanup", body: "Leaves raked and gathered from the yard, corners and fence lines." },
      { icon: Shovel, title: "Yard debris removal", body: "Windblown trash and general yard debris cleared away." },
      { icon: Scissors, title: "Bush & shrub trimming", body: "Overgrown bushes and shrubs trimmed back to a neat shape." },
      { icon: TreeDeciduous, title: "Light branch removal", body: "Small fallen or overhanging branches removed. Tree removal isn't included." },
      { icon: Wind, title: "Walkway & driveway blow-off", body: "Hard surfaces blown clean so the whole property looks finished." },
      { icon: BadgeCheck, title: "General outdoor cleanup", body: "A tidy, organized outdoor space, front, back or both." },
    ],
    guarantee: {
      title: "24-hour satisfaction guarantee",
      body: `Not happy with your cleanup? Let us know ${policies.satisfactionTerms}`,
    },
  },

  advantages: {
    heading: "Why El Paso Homeowners Choose Paw N Scoop for Yard Cleanups",
    intro: `A locally owned crew restoring El Paso yards since 2024, rated ${stats.rating.toFixed(1)} on Google.`,
    items: [
      { icon: MapPin, title: "Locally owned in El Paso", body: "We know El Paso yards: gravel, rock, desert landscaping and the wind that fills them with debris." },
      { icon: Camera, title: "Real transformations", body: "Real before-and-after results from real Paw N Scoop jobs, not stock photos." },
      { icon: Search, title: "Attention to detail", body: "Weeds along curbs and edges, corners and fence lines, not just the open areas." },
      { icon: Wrench, title: "Professional equipment", body: "The right trimming, raking and blower equipment to get the job done right." },
      { icon: MessageCircle, title: "Reliable communication", body: "Quick replies, clear estimates and an agreed scope of work before we start." },
      { icon: CalendarCheck, title: "Flexible scheduling", body: "We schedule your cleanup around your move, listing, party or busy week." },
      { icon: ClipboardCheck, title: "Customized estimates", body: "Your price is based on your yard, not a one-size-fits-all package." },
      { icon: BadgeCheck, title: "Satisfaction guarantee", body: `If something isn't right, tell us ${policies.satisfactionTerms}` },
      { icon: Shovel, title: "Cleanup now, upkeep after", body: "Lawn mowing, poop removal and deodorizing from the same crew keep the yard from getting neglected again." },
    ],
  },

  process: {
    heading: "Our Professional Yard Cleanup Process",
    intro: "From photos to a refreshed yard in four simple steps.",
    steps: [
      { title: "Tell us about your yard", body: "Send photos and describe the areas that need attention through our request form, or call or text us." },
      { title: "Receive your free estimate", body: "We review the yard's condition, confirm the work needed and send a customized quote before scheduling." },
      { title: "Professional yard cleanup", body: "Our crew does the agreed weed removal, raking, trimming and debris cleanup." },
      { title: "Final inspection", body: "We blow off walkways and driveways, check the finished areas and leave your yard clean and refreshed." },
    ],
  },

  gallery: {
    heading: "Real Backyard Cleanup Transformations in El Paso",
    intro: "Real before-and-after photos from a Paw N Scoop cleanup in El Paso: weeds and litter cleared from a gravel parkway strip for instant curb appeal.",
    category: "Yard Cleanups",
    captions: {
      "Gravel parkway strip cleanup":
        "Before: weeds growing through the gravel and along the curb, with litter in the strip. After: weeds and litter removed, gravel and curb line clean.",
    },
  },

  reviews: {
    heading: "Trusted Backyard Cleanup Services in El Paso",
    intro: "Here's what customers mention most in their Google reviews of Paw N Scoop.",
    countNote: `Our ${stats.rating.toFixed(1)} rating and ${stats.reviewCount} reviews cover all Paw N Scoop services, not only yard cleanups.`,
    keywords: ["cleanup", "clean up", "backyard", "weed", "yard", "price", "communication"],
    fallbackHighlights: ["Reasonably priced", "Great communication", "Customers for years", "Kind & professional", "Always on time", "Faithful every other week"],
  },

  areas: {
    heading: "Yard Cleanup & Weed Removal Across El Paso County",
    intro:
      "We clean up residential yards throughout El Paso County, from West El Paso to Fabens. Not sure we reach your street? Request a quote and we'll confirm.",
    linkLabel: (city) => `Yard cleanup in ${city}`,
  },

  faqs: {
    heading: "Frequently Asked Questions About Yard Cleanups",
    // Written in lib/faqs.ts, shared with the main FAQ page.
    items: pickFaqs(
      "yard-included",
      "yard-cost",
      "yard-overgrown",
      "yard-gravel-dirt",
      "yard-debris",
      "yard-shrubs",
      "yard-disposal",
      "yard-one-time",
      "yard-recurring",
      "yard-with-scooping",
      "yard-front-back",
      "yard-move",
      "yard-junk",
      "photo-estimate",
      "service-areas",
    ),
  },

  related: {
    heading: "Keep Your Yard Clean After the Cleanup",
    intro: "A cleanup resets the yard. Recurring maintenance from the same crew keeps it from getting neglected again.",
    items: [
      { icon: Scissors, href: serviceHref("lawn-care"), title: "Lawn care", body: "Mowing, edging and trimming to keep grass neat after your cleanup." },
      { icon: Shovel, href: serviceHref("poop-scooping"), title: "Dog poop removal", body: "Weekly, bi-weekly or monthly pickup so pet waste never piles up again." },
      { icon: Sprout, href: serviceHref("artificial-turf-cleaning"), title: "Artificial turf cleaning", body: "Deep brushing and odor treatments for artificial grass." },
      { icon: Droplets, href: serviceHref("disinfecting-deodorizing"), title: "Disinfecting & deodorizing", body: "Odor treatments for pet areas, patios and kennels." },
      { icon: Building2, href: "/commercial", title: "Commercial services", body: "Yard cleanups for apartments, HOAs and businesses, quoted per property." },
    ],
  },

  finalCta: {
    heading: "Ready to Take Back Your Backyard?",
    body: "Whether your yard needs a simple refresh or a complete cleanup, Paw N Scoop is ready to help. Reclaim your outdoor space without spending your weekends doing the dirty work.",
    cta: QUOTE,
    secondaryCta: CALL,
    note: "Free custom estimates. Text us yard photos to get started.",
  },

  schema: {
    serviceType: "Yard cleanup",
    alternateNames: ["Backyard cleanup", "Weed removal", "Leaf and debris removal", "Shrub trimming", "Seasonal yard cleanup"],
  },

  openQuestions: [
    "Debris disposal: do you haul away bagged leaves, weeds and debris, or leave them for the customer's trash or bulk pickup? Is it included in the estimate? That FAQ stays hidden until confirmed.",
    "Do you clean up dirt yards (weeds and debris in bare dirt)? The FAQ confirms gravel and rock (photographed) and says dirt areas are confirmed in the estimate.",
    "Do you offer recurring yard cleanups (e.g. seasonal or monthly plans), or only one-time cleanups plus recurring lawn care and poop scooping?",
    "Is there a minimum charge, or typical price ranges (small yard vs. full backyard)?",
    "Weed removal method: hand-pulling only, or also herbicide? The page doesn't mention chemical treatments.",
    "Christina's review: it isn't stored on the site, and live Google reviews only show with GOOGLE_PLACES_API_KEY set. Please send the exact text and her permission to feature it, or add the API key.",
    "Photos: there's only one yard cleanup project (a gravel parkway strip by the street). Please send real backyard, leaf and debris, shrub trimming and dirt-yard before-and-afters. Suggested names: backyard-cleanup-el-paso-tx.webp, overgrown-yard-cleanup-before-after.webp, desert-backyard-cleanup-el-paso.webp.",
    "Where was the parkway strip project?",
    "A rake-and-leaves version of the schnauzer mascot would need to be designed. The page uses the original mascot for now.",
  ],
};
