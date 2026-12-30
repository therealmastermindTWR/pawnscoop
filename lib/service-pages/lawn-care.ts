/**
 * /services/lawn-care: master-template config.
 * Primary keyword: "lawn mowing El Paso, TX". Secondary: lawn care El Paso, lawn maintenance El Paso,
 * grass cutting service El Paso, residential lawn mowing, professional lawn mowing, lawn edging and
 * trimming, recurring lawn maintenance.
 *
 * Cannibalization guard: this page is about LIVE GRASS (mow, edge, trim, blow-off). Leaves, weeds,
 * shrub trimming and debris belong to /services/yard-cleanup; artificial grass belongs to
 * /services/artificial-turf-cleaning. Both are linked, never targeted here.
 *
 * Facts come from lib/content.ts (verified inclusions, process, "call or text", commercial
 * availability, guarantee, general "need to be home" policy). Lawn care is quoted per yard.
 */
import {
  BadgeCheck,
  Building2,
  CalendarCheck,
  Droplets,
  Leaf,
  MapPin,
  MessageCircle,
  PawPrint,
  Repeat,
  Scissors,
  Search,
  Shovel,
  Sprout,
  Wind,
  Wrench,
} from "lucide-react";
import { serviceHref, site, stats } from "@/lib/content";
import type { ServicePageConfig } from "./types";

const QUOTE = { kind: "booking", label: "Get My Free Lawn Care Quote" } as const;
const CALL = { kind: "phone", label: `Call ${site.phone}` } as const;

export const lawnCarePage: ServicePageConfig = {
  slug: "lawn-care",
  name: "Lawn Care",

  seo: {
    title: "Lawn Mowing & Lawn Care in El Paso, TX | Paw N Scoop",
    absoluteTitle: true,
    description:
      "Professional lawn mowing, grass cutting, edging and trimming in El Paso, TX. Keep your yard looking its best with Paw N Scoop. Get a free quote today.",
    ogImage: {
      src: "/images/og/lawn-mowing-el-paso.jpg",
      width: 1200,
      height: 630,
      alt: "Paw N Scoop lawn mowing and lawn care in El Paso, TX: a freshly mowed side-yard lawn",
    },
  },

  hero: {
    eyebrow: "Lawn mowing & lawn care",
    h1: "Professional Lawn Mowing & Lawn Care in El Paso, TX",
    description:
      "Enjoy a beautifully maintained lawn without the hard work. Paw N Scoop provides professional grass cutting, edging, trimming and recurring lawn maintenance for El Paso homeowners.",
    primaryCta: QUOTE,
    secondaryCta: CALL,
    showRating: true,
    image: {
      src: "/images/lawn-mowing-el-paso-tx.webp",
      width: 1086,
      height: 815,
      alt: "Freshly mowed side-yard lawn in El Paso between a stucco wall and a rock wall, after Paw N Scoop lawn care",
    },
    imageShape: "landscape",
    imageLabel: "Mowed by Paw N Scoop",
    mascot: { pose: "waving", title: "Paw N Scoop's crowned schnauzer mascot waving hello" },
  },

  overview: {
    heading: "Professional Lawn Mowing & Maintenance for El Paso Homeowners",
    paragraphs: [
      "A freshly cut lawn with clean edges makes the whole home look cared for. Paw N Scoop mows your grass, edges along walkways, driveways and beds, and trims the spots a mower can't reach, so your yard looks sharp from the street and stays ready to enjoy.",
      "In El Paso, grass grows fastest in the warm months and slows down when it cools off, so a lawn that looks great one week can look shaggy a couple of weeks later. Regular lawn maintenance keeps it even, tidy and easy to keep up with.",
      "When we finish, we blow the clippings off your walkways and driveway so nothing gets tracked inside. And because we're a pet-friendly crew that also handles dog poop removal, one company can take care of the whole yard.",
    ],
    highlights: {
      heading: "Lawn care that fits your life",
      items: [
        { title: "Busy homeowners", body: "Skip the weekend mowing, edging and cleanup. We'll take care of it." },
        { title: "Families with dogs", body: "A pet-friendly crew that works around your pups and can scoop the yard too." },
        { title: "Regular maintenance", body: "Lawns that need steady upkeep to stay neat through the growing season." },
        { title: "Overgrown lawns", body: "Grass that got away from you, cut back down to a clean, even finish." },
        { title: "Special occasions", body: "A fresh-cut lawn before a party, a family visit or listing your home." },
        { title: "More than mowing", body: "Combine lawn care with poop scooping, yard cleanups or deodorizing in one quote." },
      ],
    },
  },

  quote: {
    heading: "Lawn Care Plans & Personalized Pricing",
    intro:
      "Every lawn is different, so lawn mowing is priced with a free custom quote instead of a flat rate. Tell us about your yard and how often you'd like service, and we'll put together a price that fits.",
    factorsHeading: "What goes into your quote",
    factors: [
      "Lawn size",
      "Current grass height and condition",
      "Property accessibility",
      "Front yard, backyard or both",
      "How often you'd like service",
      "Any extra cleanup needed",
    ],
    options: [
      { title: "Weekly lawn maintenance", cadence: "Every week", body: "For lawns that grow fast in the warm months and need to look sharp all the time." },
      { title: "Bi-weekly lawn maintenance", cadence: "Every two weeks", body: "A steady schedule that keeps most lawns neat and even." },
      { title: "Monthly lawn maintenance", cadence: "Once a month", body: "For slower-growing lawns and cooler months, where appropriate for your grass." },
      { title: "One-time lawn mowing", cadence: "Single visit", body: "A one-time mow, edge and trim for overgrown lawns or special occasions." },
    ],
    photoTip: {
      title: "Send us a few photos for a faster estimate",
      body: `Text a few photos of your lawn, front and back, to ${site.phone} or mention them in your quote request. It helps us give you an accurate free estimate.`,
      cta: { kind: "sms", label: "Text Us Lawn Photos" },
    },
    footnote:
      "Recurring schedules are confirmed with your quote. The free first scoop offer applies only to new recurring dog poop removal plans, not to lawn care.",
  },

  inclusions: {
    heading: "What's Included in Our Lawn Care Service?",
    intro: "Here's exactly what you get with every lawn mowing visit.",
    items: [
      { icon: Scissors, title: "Professional lawn mowing", body: "We mow your grass to an even, clean cut across the lawn." },
      { icon: Sprout, title: "Grass edging", body: "Crisp edges along sidewalks, driveways and beds for a finished look." },
      { icon: Search, title: "Grass trimming", body: "Trimming around obstacles, fences and hard-to-reach spots the mower can't get to." },
      { icon: Wind, title: "Walkway & driveway blow-off", body: "Clippings blown off walkways and driveways so nothing gets tracked inside." },
      { icon: Leaf, title: "General lawn maintenance", body: "A tidy, cared-for lawn visit after visit." },
      { icon: PawPrint, title: "Pet-friendly service", body: "We work around your pets with care and leave the yard tidy behind us." },
    ],
    guarantee: {
      title: "24-hour satisfaction guarantee",
      body: "Not happy with your lawn service? Let us know within 24 hours and we'll come back and make it right at no extra cost.",
    },
  },

  advantages: {
    heading: "Why El Paso Homeowners Choose Paw N Scoop for Lawn Care",
    intro: `A locally owned crew caring for El Paso yards since 2024, rated ${stats.rating.toFixed(1)} on Google.`,
    items: [
      { icon: MapPin, title: "Locally owned in El Paso", body: "We live and work here and take pride in keeping our neighbors' yards looking great." },
      { icon: Wrench, title: "Professional equipment", body: "Mowing, edging, trimming and blower equipment for a clean, consistent finish." },
      { icon: CalendarCheck, title: "Reliable scheduling", body: "Reviewers keep mentioning how timely we are, and automatic reminders tell you when we're coming." },
      { icon: Search, title: "Attention to detail", body: "Clean edges, trimmed corners and clear walkways, not just a quick pass with the mower." },
      { icon: MessageCircle, title: "Friendly communication", body: "Quick replies and clear updates from a friendly local team." },
      { icon: BadgeCheck, title: "Satisfaction guarantee", body: "If something isn't right, tell us within 24 hours and we'll come back and make it right at no extra cost." },
      { icon: Repeat, title: "Convenient recurring service", body: "Set up a regular schedule and stop thinking about the lawn." },
      { icon: Shovel, title: "Lawn care + poop removal, one company", body: "Dog owners can combine lawn maintenance with pet waste removal instead of hiring two companies." },
    ],
  },

  process: {
    heading: "How Our Lawn Mowing Service Works",
    intro: "From your free quote to a freshly mowed lawn in four simple steps.",
    steps: [
      { title: "Request your free quote", body: "Tell us about your lawn and send photos when you can. Use our online request form or call or text us." },
      { title: "Choose your schedule", body: "We confirm your estimate and set a service date or recurring schedule that works for you." },
      { title: "Mow, edge & trim", body: "Our team cuts the grass, keeps the edges clean and trims the hard-to-reach areas." },
      { title: "Final cleanup", body: "We blow grass clippings off walkways and driveways, leaving the property looking neat." },
    ],
  },

  gallery: {
    heading: "Real Lawn Mowing Transformations in El Paso, TX",
    intro: "Real before-and-after photos from a Paw N Scoop lawn mowing job in El Paso.",
    category: "Lawn Care",
    captions: {
      "Side-yard lawn mowing and edging":
        "Before: an overgrown, uneven side-yard lawn. After: mowed to an even cut with a clean edge along the paver border.",
    },
  },

  reviews: {
    heading: "Trusted Lawn Care by El Paso Homeowners",
    intro: "Here's what customers mention most in their Google reviews of Paw N Scoop.",
    countNote: `Our ${stats.rating.toFixed(1)} rating and ${stats.reviewCount} reviews cover all Paw N Scoop services, not only lawn care.`,
    keywords: ["lawn", "mow", "grass", "edging", "trim", "yard"],
    fallbackHighlights: ["Always on time", "Kind & professional", "Great communication", "Reasonably priced", "Customers for years", "Faithful every other week"],
  },

  areas: {
    heading: "Lawn Mowing & Lawn Care Across El Paso County",
    intro:
      "We mow and maintain residential lawns throughout El Paso County, from West El Paso to Fabens. Not sure we reach your street? Request a quote and we'll confirm.",
    linkLabel: (city) => `Lawn mowing in ${city}`,
  },

  faqs: {
    heading: "Frequently Asked Questions About Lawn Care",
    items: [
      {
        q: "How much does lawn mowing cost in El Paso?",
        a: "Lawn mowing is priced with a free custom quote. The price depends on your lawn's size, the current grass height and condition, how easy the yard is to access, whether you need the front yard, backyard or both, how often you'd like service and any extra cleanup. Texting us a few photos helps us estimate accurately.",
      },
      {
        q: "How often should I have my lawn mowed?",
        a: "Most lawns look best mowed every week or two while the grass is actively growing in the warm months, and less often when growth slows down in cooler weather. Request a quote and we'll recommend a schedule for your lawn.",
      },
      {
        q: "Do you offer weekly and bi-weekly lawn maintenance?",
        a: "Let us know whether you'd like weekly, bi-weekly or monthly service when you request your quote, and we'll confirm the schedule and pricing for your yard.",
      },
      {
        q: "Do you provide one-time lawn mowing?",
        a: "Yes. Request a one-time mow, edge and trim when you fill out your quote request, whether the lawn is overgrown or you're getting ready for a special occasion.",
      },
      {
        q: "Is edging and trimming included?",
        a: "Yes. Every lawn mowing visit includes edging along sidewalks, driveways and beds, plus trimming around obstacles and hard-to-reach areas.",
      },
      {
        q: "Can you mow overgrown grass?",
        a: "Yes. We regularly cut overgrown lawns back down to a clean, even finish, like the side yard in our before-and-after photos. Very tall or neglected grass can take more time, so it's factored into your quote.",
      },
      {
        q: "Do you provide front and backyard lawn care?",
        a: "Yes. Tell us whether you need the front yard, the backyard or both when you request your quote, and we'll price it accordingly.",
      },
      {
        q: "Can I combine lawn mowing with dog poop removal?",
        a: "Yes. You can select both services in the same quote request, and one local crew takes care of your whole yard.",
        links: [{ href: serviceHref("poop-scooping"), label: "Dog poop removal plans" }],
      },
      {
        q: "Do I need to be home during service?",
        a: "Usually not, as long as we can get into the yard. You'll get automatic reminders before visits.",
      },
      {
        q: "Do you clean up grass clippings after mowing?",
        a: "Yes. Before we leave, we blow clippings off your walkways and driveway so the property looks neat and nothing gets tracked inside.",
      },
      {
        q: "Do you offer shrub trimming and yard cleanups?",
        a: "Yes. Bush and shrub trimming, leaf, debris and weed removal and light branch removal are part of our separate yard cleanup service. You can add it to the same quote request.",
        links: [{ href: serviceHref("yard-cleanup"), label: "Yard cleanup services" }],
      },
      {
        q: "What areas of El Paso do you service?",
        a: "We serve El Paso, TX and surrounding areas throughout El Paso County, including West, East and Northeast El Paso, Horizon City, Socorro, Canutillo, San Elizario, Clint and Fabens. Request a quote and we'll confirm we can reach you.",
        links: [{ href: "/locations", label: "See all service areas" }],
      },
    ],
  },

  related: {
    heading: "Combine Lawn Care With Related Services",
    intro: "Got dogs? Pair recurring lawn mowing with dog poop removal and one crew keeps the whole yard clean, cut and ready to enjoy.",
    items: [
      { icon: Shovel, href: serviceHref("poop-scooping"), title: "Dog poop removal", body: "Weekly, bi-weekly or monthly pickup so the lawn is clean as well as cut." },
      { icon: Leaf, href: serviceHref("yard-cleanup"), title: "Yard cleanups", body: "Leaves, weeds, debris and shrub trimming beyond the lawn itself." },
      { icon: Sprout, href: serviceHref("artificial-turf-cleaning"), title: "Artificial turf cleaning", body: "Artificial grass instead of real? Deep brushing and odor treatments." },
      { icon: Droplets, href: serviceHref("disinfecting-deodorizing"), title: "Disinfecting & deodorizing", body: "Odor treatments for pet areas, patios and kennels." },
      { icon: Building2, href: "/commercial", title: "Commercial services", body: "Lawn care for apartments, HOAs and businesses, quoted per property." },
    ],
  },

  finalCta: {
    heading: "Ready for a Freshly Mowed, Beautiful Lawn?",
    body: "Spend less time mowing and more time enjoying your yard. Paw N Scoop makes lawn maintenance simple, convenient and dependable.",
    cta: QUOTE,
    secondaryCta: CALL,
    note: "Free custom quotes. Text us lawn photos for a faster estimate.",
  },

  schema: {
    serviceType: "Lawn mowing",
    alternateNames: ["Lawn care", "Lawn maintenance", "Grass cutting service", "Lawn edging and trimming"],
  },

  openQuestions: [
    "Which recurring schedules do you offer for lawn care (weekly, bi-weekly, monthly)? The site already had this marked to confirm. The page shows all three, says schedules are confirmed with the quote, and words the FAQ the same way.",
    "Do you bag or haul away clippings, or only blow them off hard surfaces? The page only claims blow-off.",
    "Is there a minimum charge, or a typical price range for an average El Paso lawn?",
    "Do you service front and back yards on the same visit? The FAQ says yes; please confirm.",
    "Which neighborhood or community is the before-and-after side yard from?",
    "Do you have more lawn photos (wide backyard shots, edging close-ups), ideally high resolution? Suggested filenames: backyard-grass-cutting-before-after.webp, residential-lawn-maintenance-el-paso.webp, lawn-edging-and-trimming-el-paso.webp.",
    "A lawn-mower version of the schnauzer mascot would need to be designed. The page uses the original waving mascot for now.",
  ],
};
