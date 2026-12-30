/**
 * /services/artificial-turf-cleaning: master-template config.
 * Primary keyword: "artificial turf cleaning El Paso, TX". Secondary: artificial grass cleaning El Paso,
 * artificial turf maintenance El Paso, synthetic grass cleaning, professional turf cleaning, pet turf
 * cleaning El Paso, artificial grass deodorizing, dog urine odor removal from artificial turf.
 *
 * Cannibalization guard: odor/deodorizing copy here is always about TURF. General yard, patio and
 * kennel deodorizing belongs to /services/disinfecting-deodorizing, which this page links to.
 *
 * Facts come from lib/content.ts (verified service description, process, commercial availability,
 * "call or text", guarantee). Turf cleaning has no published prices: it is quoted per yard.
 */
import {
  BadgeCheck,
  Brush,
  Building2,
  CalendarCheck,
  Droplets,
  Layers,
  Leaf,
  MapPin,
  PawPrint,
  Search,
  Shovel,
  Sparkles,
  SprayCan,
  Sprout,
  SunMedium,
  Wind,
  Wrench,
} from "lucide-react";
import { serviceHref, site, stats } from "@/lib/content";
import type { ServicePageConfig } from "./types";

const QUOTE = { kind: "booking", label: "Get My Free Turf Cleaning Quote" } as const;
const CALL = { kind: "phone", label: `Call ${site.phone}` } as const;

export const artificialTurfCleaningPage: ServicePageConfig = {
  slug: "artificial-turf-cleaning",
  name: "Artificial Turf Cleaning",

  seo: {
    title: "Artificial Turf Cleaning in El Paso, TX | Paw N Scoop",
    absoluteTitle: true,
    description:
      "Professional artificial turf cleaning in El Paso, TX. Deep brushing, pet residue removal and odor treatments for fresher artificial grass. Get a free quote.",
    ogImage: {
      src: "/images/og/artificial-turf-cleaning-el-paso.jpg",
      width: 1200,
      height: 630,
      alt: "Paw N Scoop artificial turf cleaning in El Paso, TX: before and after photos of a backyard's artificial grass",
    },
  },

  hero: {
    eyebrow: "Artificial turf cleaning",
    h1: "Artificial Turf Cleaning & Pet Odor Removal in El Paso, TX",
    description:
      "Bring your artificial grass back to life with professional deep cleaning, turf brushing, sanitizing and pet odor treatments. Paw N Scoop helps El Paso homeowners maintain cleaner, fresher and better-looking artificial turf.",
    primaryCta: QUOTE,
    secondaryCta: CALL,
    showRating: true,
    image: {
      src: "/images/artificial-turf-cleaning-el-paso-tx.webp",
      width: 500,
      height: 375,
      alt: "Freshly cleaned artificial turf in an El Paso backyard with a stone wall, after Paw N Scoop's turf cleaning",
    },
    imageShape: "landscape",
    imageLabel: "Cleaned by Paw N Scoop",
    mascot: { pose: "sniffing", title: "Paw N Scoop's crowned schnauzer mascot sniffing out turf odors" },
  },

  overview: {
    heading: "Professional Artificial Grass Cleaning in El Paso",
    paragraphs: [
      "Artificial grass is low-maintenance, not no-maintenance. In El Paso, desert dust and wind push grit down between the blades, and summer heat makes any pet urine trapped in the turf more noticeable. A quick rinse with the hose moves things around, but it rarely reaches what has built up underneath.",
      "Paw N Scoop's professional turf cleaning starts with removing pet waste and loose debris. We then deep-brush the turf with commercial cleaning equipment to lift matted fibers and loosen trapped residue, and finish with a sanitizing and deodorizing treatment made for artificial grass.",
      "The result is synthetic grass that looks fuller and smells fresher, whether it's a small dog run or the whole backyard. Pair it with recurring dog poop removal to keep the turf clean between deep cleanings.",
    ],
    highlights: {
      heading: "Common turf problems we clean up",
      items: [
        { title: "Lingering dog urine odors", body: "Urine residue settles into the turf and backing, especially in favorite potty spots." },
        { title: "Pet waste residue", body: "What's left behind after pickup, trapped between the blades." },
        { title: "Dirt, dust & debris", body: "Desert dust, leaves, pet hair and grit that rinsing doesn't lift out." },
        { title: "Flattened fibers", body: "High-traffic paths and play areas where the blades lie matted down." },
        { title: "Busy pet areas", body: "Dog runs and potty zones that get used every single day." },
        { title: "Weeds at the edges", body: "Weeds creeping in around borders and seams, treated as part of the service." },
      ],
    },
  },

  signs: {
    heading: "Signs Your Artificial Turf Needs Professional Cleaning",
    intro: "If any of these sound familiar, your turf is probably due for a deep cleaning.",
    items: [
      { icon: PawPrint, title: "It smells like dog urine", body: "A sharp, ammonia-like smell near your dog's favorite spots usually means urine residue has built up in the turf." },
      { icon: SunMedium, title: "Odors get worse when it's hot", body: "Heat makes trapped residue more noticeable, so the smell often peaks on hot El Paso afternoons." },
      { icon: Layers, title: "Fibers look flat or worn", body: "Matted, flattened blades in walkways and play areas make turf look older than it is." },
      { icon: Wind, title: "Dust, hair & debris build up", body: "Grit, pet hair and leaves collect between the blades and down near the backing." },
      { icon: Droplets, title: "Rinsing doesn't help anymore", body: "When hosing it down no longer freshens things up, the buildup needs brushing and a proper treatment." },
    ],
    cta: { text: "Sound familiar? Let's get your turf fresh again.", cta: QUOTE },
  },

  quote: {
    heading: "Artificial Turf Cleaning Quotes & Maintenance Options",
    intro:
      "Every turf area is different, so artificial turf cleaning is priced with a free custom quote instead of a one-size-fits-all rate. Tell us about your turf and we'll recommend the right cleaning for it.",
    factorsHeading: "What goes into your quote",
    factors: [
      "Artificial turf square footage",
      "Current turf condition",
      "Number of dogs using the turf",
      "Level of pet residue and odor",
      "Cleaning needs, like weed treatment",
      "How often you'd like service",
    ],
    options: [
      {
        title: "One-time deep cleaning",
        cadence: "Single visit",
        body: "A complete clean for turf that needs a reset: brushing, residue removal, sanitizing and deodorizing.",
      },
      {
        title: "Ongoing turf maintenance",
        cadence: "Repeat visits",
        body: "Want turf cleaning on a regular schedule? Tell us how often when you request your quote and we'll confirm availability and pricing.",
      },
    ],
    photoTip: {
      title: "Send us a few photos for a faster estimate",
      body: `Text a few photos of your artificial turf, including any problem spots, to ${site.phone} or mention them in your quote request. It helps us give you an accurate free estimate.`,
      cta: { kind: "sms", label: "Text Us Turf Photos" },
    },
    footnote:
      "The free first scoop offer applies only to new recurring dog poop removal plans, not to artificial turf cleaning.",
  },

  inclusions: {
    heading: "What's Included in Our Artificial Turf Cleaning Service?",
    intro: "Every turf cleaning follows the same thorough routine, adjusted to your turf's condition.",
    items: [
      { icon: Brush, title: "Deep artificial turf brushing", body: "Commercial cleaning equipment brushes deep into the turf." },
      { icon: Leaf, title: "Loose debris removal", body: "Leaves, dust, pet hair and other debris cleared from the surface." },
      { icon: Shovel, title: "Pet waste residue removal", body: "Pet waste and the residue trapped between the blades removed." },
      { icon: Sprout, title: "Fiber lifting & grooming", body: "Brushing lifts matted, flattened fibers so the turf looks fuller." },
      { icon: SprayCan, title: "Professional sanitizing treatment", body: "A sanitizing treatment made for artificial grass, applied following the product's instructions." },
      { icon: Sparkles, title: "Artificial grass deodorizing", body: "Deodorizing that targets pet odors in the turf instead of just masking them." },
      { icon: Search, title: "Weed treatment where needed", body: "Weeds around turf edges and seams treated when they're present." },
      { icon: BadgeCheck, title: "Final turf refresh", body: "A last grooming pass and look-over before we leave." },
    ],
    guarantee: {
      title: "24-hour satisfaction guarantee",
      body: "Not happy with your turf cleaning? Let us know within 24 hours and we'll come back and make it right at no extra cost.",
    },
  },

  advantages: {
    heading: "Why El Paso Homeowners Choose Paw N Scoop for Turf Cleaning",
    intro: `A locally owned crew caring for El Paso's pet-friendly yards since 2024, rated ${stats.rating.toFixed(1)} on Google.`,
    items: [
      { icon: MapPin, title: "Locally owned in El Paso", body: "We live and work here, so we know what desert dust and summer heat do to artificial grass." },
      { icon: PawPrint, title: "Pet-friendly yard experience", body: "Pet yards are our specialty. We clean up after dogs every day and know where turf odors start." },
      { icon: Wrench, title: "Professional turf equipment", body: "Commercial cleaning equipment for deep brushing that a garden hose and rake can't match." },
      { icon: Search, title: "Attention to detail", body: "Edges, seams and favorite potty spots get extra attention, followed by a final look-over." },
      { icon: CalendarCheck, title: "Flexible scheduling & clear communication", body: "Quick replies and a service time that works for you, with automatic reminders before visits." },
      { icon: BadgeCheck, title: "Satisfaction guarantee", body: "If something isn't right, tell us within 24 hours and we'll come back and make it right at no extra cost." },
      { icon: Shovel, title: "Turf cleaning + poop removal, one company", body: "Combine turf cleaning with recurring dog poop removal and one reliable crew handles your whole yard." },
    ],
  },

  process: {
    heading: "Our Artificial Turf Cleaning Process",
    intro: "Four steps from tired, smelly turf to fresh artificial grass.",
    steps: [
      { title: "Surface preparation", body: "We remove pet waste and loose debris so the cleaning reaches the turf itself." },
      { title: "Deep brushing", body: "Professional equipment brushes the turf to lift flattened fibers and loosen trapped residue." },
      { title: "Turf treatment", body: "We apply sanitizing and deodorizing treatments made for artificial grass, following the product instructions." },
      { title: "Final refresh", body: "Weeds are treated where needed, then the turf gets a final grooming and inspection." },
    ],
  },

  gallery: {
    heading: "Real Artificial Turf Cleaning Results in El Paso",
    intro: "Real before-and-after photos from a Paw N Scoop artificial turf cleaning in an El Paso backyard.",
    category: "Artificial Turf Cleaning",
    captions: {
      "Backyard artificial turf cleaning":
        "Before: debris left on the turf and along its edge. After: the same backyard turf cleared, brushed and refreshed by the Paw N Scoop crew.",
    },
  },

  reviews: {
    heading: "Trusted by El Paso Homeowners and Pet Owners",
    intro: "Here's what customers mention most in their Google reviews of Paw N Scoop.",
    countNote: `Our ${stats.rating.toFixed(1)} rating and ${stats.reviewCount} reviews cover all Paw N Scoop services, not only turf cleaning.`,
    keywords: ["turf", "artificial", "grass", "smell", "odor", "backyard", "yard"],
    fallbackHighlights: ["Kind & professional", "Great communication", "Always on time", "Customers for years", "Reasonably priced", "Faithful every other week"],
  },

  areas: {
    heading: "Artificial Turf Cleaning Across El Paso County",
    intro:
      "From West El Paso to Fabens, artificial grass in our desert climate deals with the same things: blowing dust, intense sun and summer heat that brings out pet odors. We clean residential turf throughout El Paso County. Not sure we reach you? Request a quote and we'll confirm.",
    linkLabel: (city) => `Turf cleaning in ${city}`,
  },

  faqs: {
    heading: "Frequently Asked Questions About Artificial Turf Cleaning",
    items: [
      {
        q: "How much does artificial turf cleaning cost in El Paso?",
        a: "Artificial turf cleaning is priced with a free custom quote. The price depends on your turf's square footage and condition, how many dogs use it, the level of pet residue and odor, any weed treatment needed and how often you'd like service. Texting us a few photos helps us estimate accurately.",
      },
      {
        q: "How often should artificial grass be professionally cleaned?",
        a: "It depends on how many pets use your turf and how much sun and traffic it gets. Turf with dogs on it daily usually needs cleaning more often than turf that's mostly decorative. Request a quote and we'll recommend a schedule for your yard.",
      },
      {
        q: "Can you reduce dog urine smells in artificial turf?",
        a: "Yes. We remove pet waste and residue, deep-brush the turf and apply a deodorizing treatment that targets pet odors at the source instead of masking them. How much the smell improves depends on how much residue has built up, and turf with heavy daily use may need regular cleaning to stay fresh.",
      },
      {
        q: "Why does my artificial grass smell worse in the summer?",
        a: "Heat makes odors from urine residue trapped in the turf more noticeable, and El Paso summers get very hot. Dry, dusty conditions also mean less rain to rinse the turf naturally. Regular cleaning keeps that buildup under control.",
      },
      {
        q: "Can professional brushing lift flattened artificial grass fibers?",
        a: "Deep brushing with commercial equipment lifts matted fibers so turf looks fuller. Results depend on the turf's age and condition, since very old or damaged fibers may not stand back up completely.",
      },
      {
        q: "Do you offer recurring artificial turf maintenance?",
        a: "Tell us how often you'd like your turf cleaned when you request a quote, and we'll confirm availability and pricing for a repeat schedule.",
      },
      {
        q: "Can I combine turf cleaning with dog poop removal?",
        a: "Yes. Many customers pair artificial turf cleaning with a recurring dog poop removal plan to keep the turf clean between deep cleanings. You can request both in the same quote.",
        links: [{ href: serviceHref("poop-scooping"), label: "Dog poop removal plans" }],
      },
      {
        q: "Do I need to remove pet waste before my appointment?",
        a: "No. Removing pet waste and loose debris is the first step of every turf cleaning, so you don't need to pick up beforehand.",
      },
      {
        q: "When can my pets return to the turf after treatment?",
        a: "OWNER TO CONFIRM: wait time per the product label.",
        status: "needs-confirmation",
      },
      {
        q: "Do you clean artificial grass at commercial properties?",
        a: "Yes. We clean artificial turf for apartment communities, HOAs and businesses. Commercial work is quoted per property.",
        links: [{ href: "/commercial", label: "Commercial services" }],
      },
      {
        q: "What areas of El Paso do you service?",
        a: "We serve El Paso, TX and surrounding areas throughout El Paso County, including West, East and Northeast El Paso, Horizon City, Socorro, Canutillo, San Elizario, Clint and Fabens. Request a quote and we'll confirm we can reach you.",
        links: [{ href: "/locations", label: "See all service areas" }],
      },
    ],
  },

  related: {
    heading: "Pair Turf Cleaning With Related Services",
    intro: "Most turf odor starts with what's left on the grass. Recurring dog poop removal plus regular turf cleaning is the easiest way to keep pet turf fresh.",
    items: [
      { icon: Shovel, href: serviceHref("poop-scooping"), title: "Dog poop removal", body: "Weekly, bi-weekly or monthly pickup keeps waste off your turf between cleanings." },
      { icon: Droplets, href: serviceHref("disinfecting-deodorizing"), title: "Disinfecting & deodorizing", body: "Odor treatments for the rest of the yard: patios, kennels, rock and dirt areas." },
      { icon: Leaf, href: serviceHref("yard-cleanup"), title: "Backyard cleanups", body: "Leaves, debris, weeds and light branch removal around the turf." },
      { icon: Building2, href: "/commercial", title: "Commercial services", body: "Turf cleaning and pet waste removal for apartments, HOAs and businesses." },
    ],
  },

  finalCta: {
    heading: "Ready to Bring Your Artificial Grass Back to Life?",
    body: "Enjoy cleaner, fresher artificial turf without the hassle. Let Paw N Scoop take care of your outdoor space with professional turf cleaning and personalized maintenance options.",
    cta: QUOTE,
    secondaryCta: CALL,
    note: "Free custom quotes. Text us photos for a faster estimate.",
  },

  schema: {
    serviceType: "Artificial turf cleaning",
    alternateNames: ["Artificial grass cleaning", "Synthetic grass cleaning", "Artificial turf maintenance", "Pet turf cleaning"],
  },

  openQuestions: [
    "How soon can pets go back on the turf after treatment? Check the product label. This FAQ stays hidden until confirmed.",
    "Which sanitizing/deodorizing products do you use? Do you have their labels or safety data sheets? The page no longer says 'pet and family safe' without documentation; it says the products are made for artificial turf and applied following their instructions.",
    "Do you offer recurring turf maintenance plans (e.g. monthly/quarterly)? The page currently says to request a repeat schedule in the quote.",
    "What equipment do you use (e.g. a power broom)? The page says 'commercial cleaning equipment'. Do you rinse or use water, or infill top-ups? Nothing about water or infill is claimed.",
    "Is there a minimum charge or typical price range for turf cleaning?",
    "Which neighborhood or community is the before-and-after turf from?",
    "Do you have more turf photos, high resolution? The hero photo is only 500x375 pixels. Suggested filenames: residential-pet-turf-maintenance-el-paso.webp.",
    "A power-broom version of the schnauzer mascot would need to be designed. The page uses the existing mascot for now.",
  ],
};
