/**
 * /services/disinfecting-deodorizing: master-template config.
 * Primary keyword: "pet odor removal El Paso, TX". Secondary: yard deodorizing El Paso, outdoor dog urine
 * odor removal, backyard deodorizing service, dog yard sanitizing, outdoor pet odor treatment,
 * professional yard deodorizing, outdoor disinfecting services.
 *
 * Cannibalization guard: this page targets ODOR TREATMENT of outdoor pet areas. Physical turf
 * cleaning (brushing, fiber lifting, residue removal) belongs to /services/artificial-turf-cleaning.
 *
 * Claims policy: no permanent/guaranteed odor elimination, no "kills 99.9%", no illness or pathogen
 * claims, no "safe for all pets and kids", no surface not confirmed. Products are described as
 * applied according to their label instructions. Verified facts (lib/content.ts): outdoor odor
 * control, pet odor treatment, artificial turf deodorizing, sanitizing treatment for pet areas,
 * waste picked up first, problem spots targeted, add-on to scooping/turf cleaning or on its own.
 */
import {
  BadgeCheck,
  Building2,
  CalendarCheck,
  ClipboardCheck,
  Dog,
  Leaf,
  MapPin,
  MessageCircle,
  PawPrint,
  Scissors,
  Search,
  Shovel,
  SprayCan,
  Sprout,
  Target,
  Wrench,
} from "lucide-react";
import { policies, serviceHref, site, stats } from "@/lib/content";
import { pickFaqs } from "@/lib/faqs";
import type { ServicePageConfig } from "./types";

const QUOTE = { kind: "booking", label: "Get My Free Deodorizing Quote" } as const;
const CALL = { kind: "phone", label: `Call ${site.phone}` } as const;

export const disinfectingDeodorizingPage: ServicePageConfig = {
  slug: "disinfecting-deodorizing",
  name: "Disinfecting & Deodorizing",

  seo: {
    title: "Yard Deodorizing & Pet Odor Removal in El Paso, TX | Paw N Scoop",
    absoluteTitle: true,
    description:
      "Professional outdoor pet odor removal and yard deodorizing in El Paso, TX. Refresh your backyard and outdoor dog areas. Request your free estimate.",
    ogImage: {
      src: "/images/og/pet-odor-removal-el-paso.jpg",
      width: 1200,
      height: 630,
      alt: "Paw N Scoop yard deodorizing and pet odor removal in El Paso, TX: a deodorizing treatment being sprayed on artificial turf",
    },
  },

  hero: {
    eyebrow: "Pet odor removal & yard deodorizing",
    h1: "Outdoor Pet Odor Removal & Yard Deodorizing in El Paso, TX",
    description:
      "Enjoy a fresher outdoor space with professional deodorizing and targeted treatments for unpleasant pet odors in your backyard. Paw N Scoop helps El Paso pet owners maintain cleaner, more enjoyable outdoor spaces.",
    primaryCta: QUOTE,
    secondaryCta: CALL,
    showRating: true,
    image: {
      src: "/images/outdoor-pet-odor-treatment-el-paso.webp",
      width: 1200,
      height: 901,
      alt: "Paw N Scoop crew member spraying an outdoor pet odor treatment across artificial turf with a hose-end sprayer",
    },
    imageShape: "landscape",
    imageLabel: "Odor treatment in progress",
    mascot: { pose: "sniffing", title: "Paw N Scoop's crowned schnauzer mascot sniffing out pet odors" },
  },

  overview: {
    heading: "Professional Outdoor Pet Odor Treatments in El Paso",
    paragraphs: [
      "Even when the poop gets picked up, a backyard can still smell. Dogs return to the same relief spots day after day, and urine residue and organic buildup collect in those areas. In El Paso's hot, dry weather, with little rain to rinse things away, those odors become much more noticeable, especially on summer afternoons.",
      "Getting a yard to smell fresh takes three different jobs. Removing pet waste takes away the obvious source. Cleaning a surface, like deep-brushing artificial turf, lifts out residue. A deodorizing or sanitizing treatment is applied to the areas where odors build up. This service is that third step, a targeted odor treatment, and we always pick up the waste first.",
      "Add it on its own when the yard needs refreshing, or pair it with recurring dog poop removal or artificial turf cleaning to help keep odors under control.",
    ],
    highlights: {
      heading: "Common odor concerns we treat",
      items: [
        { title: "Persistent dog urine odors", body: "That ammonia smell that hangs around your dog's favorite spots." },
        { title: "Smelly pet areas", body: "Dog runs, side yards and potty areas that never quite smell fresh." },
        { title: "Worse in the heat", body: "Odors that get stronger every time the El Paso temperature climbs." },
        { title: "High-use relief spots", body: "The few spots your dogs use every single day." },
        { title: "Before a gathering", body: "Refresh the yard before guests come over." },
        { title: "Multi-dog homes", body: "More dogs means more buildup and more frequent odor problems." },
      ],
    },
  },

  quote: {
    heading: "Yard Deodorizing Quotes & Maintenance Options",
    intro:
      "Every yard's odor problem is different, so deodorizing is priced with a free custom quote, not a package. Tell us about the area and your pets and we'll recommend a treatment.",
    factorsHeading: "What goes into your quote",
    factors: [
      "Size of the treatment area",
      "Surface type",
      "Number of pets",
      "Severity of the odors",
      "Current condition of the area",
      "How often you'd like treatment",
    ],
    options: [
      { title: "One-time treatment", cadence: "Single visit", body: "Refresh the yard's pet areas, on its own or before a gathering." },
      { title: "Add to poop scooping", cadence: "Add-on", body: "Pair a deodorizing treatment with your recurring dog poop removal plan." },
      { title: "Add to turf cleaning", cadence: "Add-on", body: "Combine with artificial turf cleaning for turf that looks and smells fresher." },
      { title: "Repeat treatments", cadence: "Ongoing", body: "Want treatments on a regular schedule? Ask in your quote and we'll confirm availability and pricing." },
    ],
    photoTip: {
      title: "Tell us where it smells",
      body: `Text photos of the problem areas and the surfaces they're on (turf, gravel, concrete and so on) to ${site.phone}, or describe them in your quote request. It helps us recommend the right treatment.`,
      cta: { kind: "sms", label: "Text Us Photos" },
    },
    footnote:
      "No package pricing or bundle discounts. Every quote is custom. The free first scoop offer applies only to new recurring dog poop removal plans, not to deodorizing.",
  },

  inclusions: {
    heading: "What's Included in Our Disinfecting & Deodorizing Services?",
    intro: "Every treatment is planned around your yard's problem areas and the surfaces they're on.",
    items: [
      { icon: Shovel, title: "Waste pickup first", body: "We remove pet waste from the treatment area so the treatment reaches the surface." },
      { icon: Search, title: "Odor problem-area inspection", body: "We find the spots your pets use most and where odors build up." },
      { icon: Target, title: "Targeted pet odor treatment", body: "Treatment focused on the odor sources, not just a quick spray over the whole yard." },
      { icon: SprayCan, title: "Outdoor deodorizing", body: "A deodorizing treatment that targets pet odors instead of covering them with fragrance." },
      { icon: BadgeCheck, title: "Sanitizing treatment for pet areas", body: "A sanitizing product for frequently used pet areas, applied according to its label instructions." },
      { icon: PawPrint, title: "Frequently used pet areas", body: "Relief spots, dog runs and the paths your dogs use every day." },
      { icon: Sprout, title: "Surface-appropriate application", body: "Products used only on surfaces they're intended for, including artificial turf." },
    ],
    guarantee: {
      title: "24-hour satisfaction guarantee",
      body: `Not happy with your service? Let us know ${policies.satisfactionTerms}`,
    },
  },

  advantages: {
    heading: "Why El Paso Pet Owners Choose Paw N Scoop for Yard Deodorizing",
    intro: `A locally owned crew caring for El Paso pet yards since 2024, rated ${stats.rating.toFixed(1)} on Google.`,
    items: [
      { icon: MapPin, title: "Locally owned in El Paso", body: "We know how El Paso heat brings out backyard pet odors." },
      { icon: Dog, title: "Outdoor pet area experience", body: "We clean up after dogs every day, so we know where odors start." },
      { icon: Wrench, title: "Professional treatment equipment", body: "Sprayer equipment for even, targeted application across the problem areas." },
      { icon: Target, title: "Focus on high-use spots", body: "Extra attention to relief spots and dog runs, where odors build up most." },
      { icon: CalendarCheck, title: "Flexible scheduling", body: "One-time treatments or add-ons to the visits you already have with us." },
      { icon: MessageCircle, title: "Reliable communication", body: "Quick replies, clear quotes and aftercare instructions when we're done." },
      { icon: ClipboardCheck, title: "Customized recommendations", body: "Treatment matched to your yard, your surfaces and your pets." },
      { icon: Leaf, title: "Your complete outdoor crew", body: "Poop removal, turf cleaning, lawn care and yard cleanups from the same team." },
    ],
  },

  process: {
    heading: "Our Outdoor Deodorizing & Treatment Process",
    intro: "From your free quote to a fresher yard in four steps.",
    steps: [
      { title: "Request your free quote", body: "Tell us about the outdoor area and where the odors are worst, through our request form or by call or text." },
      { title: "Assess the treatment area", body: "We remove pet waste, identify the affected surfaces and recommend an appropriate treatment." },
      { title: "Apply the treatment", body: "We apply the right deodorizing or sanitizing product according to its label instructions." },
      { title: "Final review", body: "We check the treated area and share aftercare and pet re-entry instructions for the product used." },
    ],
  },

  gallery: {
    heading: "Professional Outdoor Pet Area Treatments in El Paso",
    intro: "Odor isn't something a photo can show, so instead of before-and-afters, here's what our outdoor pet area service looks like.",
    category: "Outdoor Deodorizing",
    photos: [
      {
        src: "/images/outdoor-pet-odor-treatment-el-paso.webp",
        width: 1200,
        height: 901,
        alt: "Paw N Scoop crew member spraying a deodorizing treatment across artificial turf with a hose-end sprayer",
        caption: "Applying a deodorizing treatment to artificial turf with a hose-end sprayer.",
      },
      {
        src: "/images/crew.webp",
        width: 1200,
        height: 1600,
        alt: "Paw N Scoop crew member with a scooper and waste bag in a dirt backyard, greeted by two dogs",
        caption: "Pet waste is picked up before any treatment.",
      },
      {
        src: "/images/artificial-turf-cleaning-el-paso-tx.webp",
        width: 500,
        height: 375,
        alt: "Clean artificial turf in an El Paso backyard after a Paw N Scoop turf cleaning",
        caption: "Backyard turf after a Paw N Scoop turf cleaning, which includes deodorizing.",
      },
    ],
    photoNote: "These photos show our service. They don't show odor results, which depend on each yard.",
  },

  reviews: {
    heading: "Trusted by El Paso Pet Owners",
    intro: "Here's what customers mention most in their Google reviews of Paw N Scoop.",
    countNote: `Our ${stats.rating.toFixed(1)} rating and ${stats.reviewCount} reviews cover all Paw N Scoop services, not only deodorizing.`,
    keywords: ["smell", "odor", "fresh", "deodor", "clean", "professional"],
    fallbackHighlights: ["Kind & professional", "Great communication", "Customers for years", "Always on time", "Faithful every other week", "Reasonably priced"],
  },

  areas: {
    heading: "Outdoor Pet Odor Removal Across El Paso County",
    intro:
      "We treat outdoor pet areas at homes throughout El Paso County, from West El Paso to Fabens. Not sure we reach your street? Request a quote and we'll confirm.",
    linkLabel: (city) => `Pet odor removal in ${city}`,
  },

  faqs: {
    heading: "Frequently Asked Questions About Yard Deodorizing",
    // Written in lib/faqs.ts, shared with the main FAQ page.
    items: pickFaqs(
      "deo-cost",
      "deo-odors",
      "deo-summer",
      "deo-difference",
      "deo-frequency",
      "deo-surfaces",
      "deo-waste-first",
      "deo-precautions",
      "deo-duration",
      "deo-with-scooping",
      "deo-standalone",
    ),
  },

  related: {
    heading: "Pair Deodorizing With Related Services",
    intro: "Odor control works best when pet waste never piles up. Combine recurring dog poop removal with deodorizing for a yard that stays fresher.",
    items: [
      { icon: Shovel, href: serviceHref("poop-scooping"), title: "Dog poop removal", body: "Weekly, bi-weekly or monthly pickup removes the biggest odor source." },
      { icon: Sprout, href: serviceHref("artificial-turf-cleaning"), title: "Artificial turf cleaning", body: "A full deep clean for turf: brushing, residue removal and treatment." },
      { icon: Leaf, href: serviceHref("yard-cleanup"), title: "Yard cleanups", body: "Clear leaves, weeds and debris from the yard." },
      { icon: Scissors, href: serviceHref("lawn-care"), title: "Lawn care", body: "Mowing, edging and trimming for natural grass." },
      { icon: Building2, href: "/commercial", title: "Commercial services", body: "Pet area deodorizing for apartments, HOAs and businesses." },
    ],
  },

  finalCta: {
    heading: "Ready for a Fresher-Smelling Backyard?",
    body: "Spend more time enjoying your outdoor space without unpleasant pet odors. Paw N Scoop offers customized outdoor deodorizing treatments for your yard's specific needs.",
    cta: QUOTE,
    secondaryCta: CALL,
    note: "Free custom quotes for one-time treatments and add-ons.",
  },

  schema: {
    serviceType: "Outdoor pet odor removal",
    alternateNames: ["Yard deodorizing", "Backyard deodorizing service", "Outdoor pet odor treatment", "Dog yard sanitizing"],
  },

  openQuestions: [
    "Product names and labels: which deodorizing and sanitizing/disinfecting products do you use? Are they EPA-registered disinfectants or sanitizers, and for which surfaces? Until confirmed, the page avoids disinfection, pathogen and 'pet and family safe' claims and says products are used as their labels direct.",
    "Pet re-entry time after treatment (from the product label). That FAQ stays hidden until confirmed. Step 4 promises re-entry instructions, so the crew should provide them on site.",
    "Which surfaces do you treat: natural grass, gravel/rock, dirt, concrete patios, kennels? The page only confirms artificial turf and 'frequently used pet areas'.",
    "Do you offer recurring treatment schedules (e.g. monthly)? The page says to ask in the quote.",
    "Is there a minimum charge or typical price for a treatment?",
    "Is the hose-end sprayer photo a real Paw N Scoop job photo? Please confirm, or send real ones (sprayer, treating dog areas, gravel or patio). Suggested names: backyard-deodorizing-el-paso-tx.webp, dog-yard-deodorizing-service.webp, professional-pet-area-cleaning-el-paso.webp.",
    "A pump-sprayer version of the schnauzer mascot would need to be designed. The page uses the original mascot for now.",
    "The service name says 'Disinfecting'. If your products aren't registered disinfectants, consider renaming the service to 'Sanitizing & Deodorizing' or 'Yard Deodorizing'. That's a site-wide change, so I haven't made it.",
  ],
};
