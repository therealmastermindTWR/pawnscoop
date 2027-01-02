/**
 * /services/poop-scooping: master-template config.
 * Primary keyword: "dog poop removal El Paso, TX". Secondary: pooper scooper service, pet waste removal,
 * dog waste removal, weekly dog poop removal, dog poop pickup service, one-time dog poop cleanup,
 * residential pet waste removal.
 *
 * Every fact here comes from lib/content.ts (Jobber prices, published guarantees, promo terms,
 * review summaries, service areas) or the owner's own materials (logo "EST. 2024", job photos).
 */
import {
  BadgeCheck,
  Building2,
  CalendarCheck,
  Camera,
  ClipboardCheck,
  Droplets,
  HeartHandshake,
  Leaf,
  MapPin,
  MessageCircle,
  Scissors,
  ShieldCheck,
  Shovel,
  Sprout,
} from "lucide-react";
import { policies, promo, scoopPlans, serviceHref, site, stats } from "@/lib/content";
import { pickFaqs } from "@/lib/faqs";
import type { ServicePageConfig } from "./types";

export const poopScoopingPage: ServicePageConfig = {
  slug: "poop-scooping",
  name: "Dog Poop Removal",

  seo: {
    title: "Dog Poop Removal in El Paso, TX | Paw N Scoop",
    absoluteTitle: true,
    description:
      "Reliable dog poop removal in El Paso, TX. Weekly, bi-weekly, monthly and one-time pet waste cleanup. Your first scoop is free with a recurring plan.",
    ogImage: {
      src: "/images/og/dog-poop-removal-el-paso.jpg",
      width: 1200,
      height: 630,
      alt: "Paw N Scoop dog poop removal in El Paso, TX: a crew member on the job with two friendly dogs",
    },
  },

  hero: {
    eyebrow: "Dog poop removal",
    h1: "Dog Poop Removal & Pooper Scooper Services in El Paso, TX",
    description:
      "Enjoy a cleaner backyard without the dirty work. Paw N Scoop offers professional pet waste removal with weekly, bi-weekly, monthly and one-time cleanup options.",
    primaryCta: { kind: "booking", label: "Get My Free Quote" },
    secondaryCta: { kind: "phone", label: `Call ${site.phone}` },
    promo: {
      title: "Your first scoop is free",
      terms: "For new weekly, bi-weekly and monthly poop-scooping plans. One-time cleanups aren't included.",
    },
    showRating: true,
    image: {
      src: "/images/crew.webp",
      width: 1200,
      height: 1600,
      alt: "Paw N Scoop crew member on a pet waste removal visit with a scooper and bag, greeted by two friendly dogs",
    },
    imageLabel: "The Paw N Scoop crew",
  },

  overview: {
    heading: "Professional Pet Waste Removal for El Paso Homeowners",
    paragraphs: [
      "Picking up after the dog is the yard chore nobody wants. Paw N Scoop is a locally owned pooper scooper service in El Paso, TX: we come to your home on a set schedule, remove the dog waste from your yard and leave it ready for kids, guests and pets.",
      "Most customers choose recurring service. Weekly visits keep up with busy families and homes with more than one dog, while bi-weekly and monthly plans suit yards that need less frequent attention. Every visit includes a yard inspection and a secure gate check, with a photo confirmation when we're done.",
      "If the yard has gotten away from you, a one-time Platinum Rescue cleanup resets it in a single visit, whether you're catching up after a busy stretch, getting ready for a party or preparing for a move-in or move-out.",
    ],
    highlights: {
      heading: "Built around real El Paso yards",
      items: [
        { title: "Gravel & rock yards", body: "Rock landscaping is everywhere in El Paso, and it's where waste hides best. We clean it visit after visit." },
        { title: "Dirt & desert yards", body: "Bare dirt yards like the one in our before-and-after photos below." },
        { title: "Busy, multi-dog homes", body: "Weekly service keeps up with households that have more than one dog. Just tell us how many when you request a quote." },
        { title: "Yards that need a reset", body: "A one-time Platinum Rescue cleanup for overwhelmed yards, events and move-ins or move-outs." },
      ],
    },
  },

  pricing: {
    heading: "Dog Poop Removal Plans & Pricing",
    intro: "Simple pricing for recurring pet waste removal, plus a one-time cleanup for yards that need a reset.",
    promoBadge: "First scoop free",
    groups: [
      {
        id: "recurring",
        label: "Recurring service",
        description: "Scheduled visits that keep your yard clean. New recurring plans get the first scoop free.",
        plans: [
          {
            name: scoopPlans.weekly.name,
            price: scoopPlans.weekly.price,
            cadence: "Every week",
            summary: "Our signature weekly visit for busy pet homes.",
            promoEligible: true,
            highlight: "Most popular",
            priceSpec: { type: "unit", price: scoopPlans.weekly.amount, unit: "week" },
          },
          {
            name: scoopPlans.biweekly.name,
            price: scoopPlans.biweekly.price,
            cadence: "Every two weeks",
            summary: "Dependable visits every two weeks.",
            promoEligible: true,
            priceSpec: { type: "unit", price: scoopPlans.biweekly.amount, unit: "visit" },
          },
          {
            name: scoopPlans.monthly.name,
            price: scoopPlans.monthly.price,
            cadence: "Once a month",
            summary: "A professional monthly cleanup for lighter needs.",
            promoEligible: true,
            priceSpec: { type: "unit", price: scoopPlans.monthly.amount, unit: "visit" },
          },
        ],
      },
      {
        id: "one-time",
        label: "One-time cleanup",
        description: "A single visit for overwhelmed yards. Not part of the free first scoop offer.",
        plans: [
          {
            name: scoopPlans.oneTime.name,
            price: scoopPlans.oneTime.price,
            cadence: "One visit",
            summary: "One-time cleanup for overwhelmed yards, events and move-ins/move-outs.",
            priceSpec: { type: "from", minPrice: scoopPlans.oneTime.amount },
          },
        ],
      },
    ],
    footnote: promo.eligibility,
  },

  inclusions: {
    heading: "What's Included With Every Visit",
    items: [
      { icon: Shovel, title: "Pet waste removal", body: "We remove the dog waste from your yard on every visit." },
      { icon: ClipboardCheck, title: "Yard inspection", body: "A quick check of the yard each time we come by." },
      { icon: ShieldCheck, title: "Secure gate check", body: "We double-check every gate before we leave." },
      { icon: Camera, title: "Photo confirmation", body: "You get a photo of your closed gate after each visit." },
      { icon: CalendarCheck, title: "Flexible scheduling", body: "Weekly, bi-weekly or monthly plans, or a one-time cleanup, with automatic reminders before visits." },
      { icon: HeartHandshake, title: "Professional, pet-friendly crew", body: "A friendly, respectful local crew that treats your yard and your pups right." },
    ],
    guarantee: {
      title: "24-hour satisfaction guarantee",
      body: `Not happy with a visit? Let us know ${policies.satisfactionTerms}`,
    },
  },

  advantages: {
    heading: "Why El Paso Pet Owners Choose Paw N Scoop",
    intro: `A local crew scooping El Paso yards since 2024, rated ${stats.rating.toFixed(1)} across ${stats.reviewCount} Google reviews.`,
    items: [
      { icon: MapPin, title: "Locally owned", body: "Paw N Scoop is owned and run here in El Paso. Some of our customers have trusted us with their yards for two years and counting." },
      { icon: CalendarCheck, title: "Dependable visits", body: "Reviewers keep mentioning how timely we are, and bi-weekly customers say we show up like clockwork. Automatic reminders tell you when we're coming." },
      { icon: MessageCircle, title: "Clear communication", body: "Quick replies, visit confirmations and a gate photo after every visit, so you're never left wondering whether we came by." },
      { icon: ShieldCheck, title: "Gate security", body: "Our Gate Security Guarantee: every gate double-checked before we leave, with photo proof." },
      { icon: BadgeCheck, title: "Satisfaction guarantee", body: `If a visit isn't right, tell us ${policies.satisfactionTerms}` },
      { icon: Sprout, title: "One company for the whole yard", body: "The same local crew also handles artificial turf cleaning, lawn care, yard cleanups and deodorizing, so you can add services without hiring someone new." },
    ],
  },

  process: {
    heading: "How Our Dog Poop Removal Service Works",
    intro: "From your free quote to a cleaner yard in four simple steps.",
    steps: [
      { title: "Request your free quote", body: `Fill out our quick online request form and choose Dog Poop Scooping, or call or text ${site.phone}.` },
      { title: "Choose your cleanup schedule", body: "Pick weekly, bi-weekly or monthly service, or a one-time cleanup. We confirm your quote and set your service day." },
      { title: "We remove the waste & inspect your yard", body: "Our crew removes the dog waste from your yard and checks it over before we leave." },
      { title: "We secure your gate & send a photo", body: "We double-check your gate and send a photo confirmation, so you know your yard and pets are secure." },
    ],
  },

  gallery: {
    heading: "Real Dog Poop Cleanup Results in El Paso, TX",
    intro: "Real photos from a Paw N Scoop pet waste cleanup. Drag the slider to compare the yard before and after.",
    category: "Pet Waste Removal",
    captions: {
      "Dirt backyard pet waste cleanup": "Dog waste picked up across a dirt backyard by the Paw N Scoop crew.",
    },
  },

  reviews: {
    heading: "What El Paso Pet Owners Say",
    intro: "Here's what customers mention most in their Google reviews of our pet waste removal service.",
    keywords: ["poop", "scoop", "waste", "weekly", "bi-weekly", "every other week", "reliable", "on time", "timely", "professional"],
    fallbackHighlights: ["Always on time", "Faithful every other week", "Great communication", "Kind & professional", "Customers for years", "Reasonably priced"],
  },

  areas: {
    heading: "Dog Poop Removal Services Across El Paso County",
    intro:
      "We provide residential pet waste removal in El Paso, TX and communities throughout El Paso County. Not sure we reach your street? Request a quote and we'll confirm.",
    linkLabel: (city) => `${city} service area`,
  },

  faqs: {
    heading: "Frequently Asked Questions About Dog Poop Removal",
    // Written in lib/faqs.ts, shared with the main FAQ page.
    items: pickFaqs(
      "scoop-cost",
      "scoop-frequency",
      "scoop-plans",
      "free-scoop",
      "scoop-one-time",
      "scoop-multiple-dogs",
      "scoop-surfaces",
      "be-home",
      "pets-during-service",
      "scoop-disposal",
      "gate-security",
      "scoop-combine",
      "service-areas",
    ),
  },

  related: {
    heading: "Related Yard Services",
    intro: "Pet waste removal is where most customers start. When your yard needs more, the same crew can help.",
    items: [
      { icon: Sprout, href: serviceHref("artificial-turf-cleaning"), title: "Artificial turf cleaning", body: "Dogs on artificial grass? Deep brushing, pet residue removal and sanitizing keep turf fresh." },
      { icon: Droplets, href: serviceHref("disinfecting-deodorizing"), title: "Disinfecting & deodorizing", body: "Lingering pet odors? Sanitizing and odor treatments for pet areas, yards and turf." },
      { icon: Leaf, href: serviceHref("yard-cleanup"), title: "Yard cleanups", body: "Leaves, debris, weeds and light branch removal when the whole yard needs a reset." },
      { icon: Scissors, href: serviceHref("lawn-care"), title: "Lawn care", body: "Mowing, edging and trimming to keep your grass neat." },
      { icon: Building2, href: "/commercial", title: "Commercial pet waste removal", body: "Apartment communities, HOAs and businesses, quoted per property." },
    ],
  },

  finalCta: {
    heading: "Ready for a Poop-Free Backyard?",
    body: "Let Paw N Scoop handle the dirty work so you can spend more time enjoying your yard and your pets.",
    cta: { kind: "booking", label: "Get My Free Quote" },
    secondaryCta: { kind: "phone", label: `Call ${site.phone}` },
    note: `${promo.short}.`,
  },

  schema: {
    serviceType: "Dog poop removal",
    alternateNames: ["Pooper scooper service", "Pet waste removal", "Dog waste removal", "Dog poop pickup service"],
  },

  openQuestions: [
    "What happens to the dog waste after cleanup (bagged and left in the customer's trash bin, or hauled away)? The FAQ stays hidden until confirmed.",
    "Can dogs stay in the yard during a visit? The FAQ currently uses the existing 'tell us about your pets' answer.",
    "Do prices change with the number of dogs or the yard size?",
    "Do recurring plans include grass lawns and artificial turf? The page only lists gravel/rock and dirt yards, which our photos show.",
    "Does the free first scoop apply to new customers only, or to any new recurring plan?",
    "In which neighborhood or community was the before-and-after yard? The caption gives no location until confirmed.",
    "Is 'Weekly Deluxe' still the most popular plan (badge on the pricing card)?",
  ],
};
