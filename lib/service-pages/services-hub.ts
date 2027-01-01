/**
 * /services: the service hub. Broad, multi-service intent ("yard care services El Paso, TX",
 * outdoor cleaning services, backyard maintenance, pet-friendly yard care, commercial outdoor
 * maintenance). It summarizes and links. Each service's own page owns its primary keyword, pricing
 * and detailed FAQs.
 */
import {
  BadgeCheck,
  Building2,
  CalendarCheck,
  Droplets,
  Laptop,
  Layers,
  MapPin,
  MessageCircle,
  PawPrint,
  Scissors,
  ShieldCheck,
  Shovel,
  Sprout,
} from "lucide-react";
import type { ServiceCard } from "@/components/service-page/sections";
import { promo, serviceHref, site, stats } from "@/lib/content";
import type { ServicePageConfig } from "./types";

const QUOTE = { kind: "booking", label: "Get My Free Quote" } as const;

export const serviceCards: ServiceCard[] = [
  {
    title: "Dog Poop Removal",
    body: "Professional pet waste removal with weekly, bi-weekly, monthly and one-time cleanup options for El Paso homeowners.",
    href: serviceHref("poop-scooping"),
    cta: "Explore Dog Poop Removal",
    image: { src: "/images/crew.webp", alt: "Paw N Scoop crew member on a dog poop removal visit with two friendly dogs" },
  },
  {
    title: "Artificial Turf Cleaning",
    body: "Professional artificial grass cleaning, deep brushing, pet residue removal and deodorizing treatments.",
    href: serviceHref("artificial-turf-cleaning"),
    cta: "Explore Turf Cleaning",
    image: { src: "/images/artificial-turf-cleaning-el-paso-tx.webp", alt: "Clean artificial turf in an El Paso backyard after Paw N Scoop turf cleaning" },
  },
  {
    title: "Lawn Care",
    body: "Professional lawn mowing, grass edging, trimming and recurring lawn maintenance for a neat, well-maintained yard.",
    href: serviceHref("lawn-care"),
    cta: "Explore Lawn Care",
    image: { src: "/images/lawn-mowing-el-paso-tx.webp", alt: "Freshly mowed side-yard lawn in El Paso after Paw N Scoop lawn care" },
  },
  {
    title: "Yard Cleanups",
    body: "Restore neglected outdoor spaces with weed removal, leaf and debris cleanup, shrub trimming and general backyard maintenance.",
    href: serviceHref("yard-cleanup"),
    cta: "Explore Yard Cleanups",
    image: { src: "/images/front-yard-gravel-cleanup-el-paso.webp", alt: "Gravel parkway strip cleared of weeds and litter after a Paw N Scoop yard cleanup" },
  },
  {
    title: "Disinfecting & Deodorizing",
    body: "Target unpleasant outdoor pet odors with appropriate deodorizing and sanitizing treatments for designated outdoor areas.",
    href: serviceHref("disinfecting-deodorizing"),
    cta: "Explore Deodorizing Services",
    image: { src: "/images/outdoor-pet-odor-treatment-el-paso.webp", alt: "Paw N Scoop crew member spraying an outdoor pet odor treatment on artificial turf" },
  },
  {
    title: "Commercial Services",
    body: "Customized outdoor cleaning and maintenance solutions for apartment communities, HOAs, property managers and businesses.",
    href: "/commercial",
    cta: "Explore Commercial Services",
    mascot: true,
  },
];

export const servicesHub: ServicePageConfig = {
  slug: "services",
  path: "/services",
  breadcrumbParents: [],
  name: "Services",

  seo: {
    title: "Yard Care & Outdoor Cleaning Services in El Paso, TX | Paw N Scoop",
    absoluteTitle: true,
    description:
      "Professional yard care in El Paso, TX. Dog poop removal, artificial turf cleaning, lawn mowing, yard cleanups and deodorizing. Get your free quote.",
    ogImage: {
      src: "/images/og/yard-care-services-el-paso.jpg",
      width: 1200,
      height: 630,
      alt: "Paw N Scoop yard care and outdoor cleaning services in El Paso, TX: poop removal, turf cleaning, lawn care, yard cleanups and deodorizing",
    },
  },

  hero: {
    eyebrow: "Our services",
    h1: "Complete Yard Care & Outdoor Cleaning Services in El Paso, TX",
    description:
      "One local crew for all your outdoor maintenance needs. From professional dog poop removal and artificial turf cleaning to lawn mowing, backyard cleanups and deodorizing, Paw N Scoop keeps El Paso outdoor spaces clean, fresh and ready to enjoy.",
    primaryCta: QUOTE,
    secondaryCta: { kind: "link", href: "#services", label: "Explore Our Services" },
    showRating: true,
    mascot: { pose: "waving", title: "Paw N Scoop's crowned schnauzer mascot waving hello" },
  },

  inclusions: {
    heading: "One Local Company. Complete Yard Care Solutions.",
    eyebrow: "Combine services",
    intro:
      "Instead of coordinating a pooper scooper, a lawn crew and a cleanup company, request everything from one local team. Select as many services as you need in a single quote request and we'll put together a plan for your yard.",
    items: [
      { icon: Shovel, title: "Dog poop removal + lawn mowing", body: "A yard that's both clean and freshly cut, from the same crew.", href: serviceHref("lawn-care") },
      { icon: Sprout, title: "Turf cleaning + deodorizing", body: "Deep-cleaned artificial grass plus targeted odor treatments for pet areas.", href: serviceHref("disinfecting-deodorizing") },
      { icon: Layers, title: "Backyard cleanup + recurring upkeep", body: "Reset the yard once, then keep it that way with recurring poop removal and lawn care.", href: serviceHref("yard-cleanup") },
      { icon: Building2, title: "Commercial pet waste + outdoor maintenance", body: "One provider for an apartment community's, HOA's or business's shared outdoor spaces.", href: "/commercial" },
    ],
    guarantee: {
      title: "Build a plan for your yard",
      body: "Tell us which services you need in one quote request. We'll quote the combination for your property.",
    },
  },

  advantages: {
    heading: "Why El Paso Homeowners & Businesses Choose Paw N Scoop",
    intro: `Locally owned since 2024 and rated ${stats.rating.toFixed(1)} across ${stats.reviewCount} Google reviews.`,
    items: [
      { icon: MapPin, title: "Locally owned", body: "Owned and run here in El Paso, caring for yards across El Paso County." },
      { icon: Layers, title: "Every outdoor service, one crew", body: "Poop removal, turf cleaning, lawn care, cleanups and deodorizing, plus commercial services for properties." },
      { icon: MessageCircle, title: "Reliable communication", body: "Quick replies, clear quotes and automatic reminders before visits." },
      { icon: CalendarCheck, title: "Flexible scheduling", body: "Recurring plans or one-time visits, scheduled around your week." },
      { icon: Laptop, title: "Easy online quotes", body: "Request a free quote online in a few minutes, or call or text us." },
      { icon: PawPrint, title: "Pet-friendly service", body: "A crew that loves dogs and works around your pets with care." },
      { icon: BadgeCheck, title: "24-hour satisfaction guarantee", body: "If something isn't right, tell us within 24 hours and we'll come back and make it right at no extra cost." },
      { icon: ShieldCheck, title: "Gate security", body: "On poop scooping visits we double-check every gate and send a photo confirmation." },
    ],
  },

  process: {
    heading: "Getting Started With Paw N Scoop Is Easy",
    intro: "From choosing your services to enjoying your yard in four steps.",
    steps: [
      { title: "Choose your services", body: "Select one service or several in our online quote request form." },
      { title: "Get your free quote", body: "Tell us about your property and the areas that need attention. Photos help, and you can call or text us too." },
      { title: "Schedule your service", body: "We confirm the scope of work, pricing and your service date or recurring schedule." },
      { title: "Enjoy your outdoor space", body: "Our team completes the agreed services and leaves your yard ready to enjoy." },
    ],
  },

  gallery: {
    heading: "Real Yard Transformations Across El Paso",
    intro: "Real before-and-after photos from Paw N Scoop jobs, plus outdoor deodorizing in action. Each one links to that service's page.",
    category: ["Pet Waste Removal", "Artificial Turf Cleaning", "Lawn Care", "Yard Cleanups"],
    categoryLinks: {
      "Pet Waste Removal": { href: serviceHref("poop-scooping"), label: "See dog poop removal" },
      "Artificial Turf Cleaning": { href: serviceHref("artificial-turf-cleaning"), label: "See artificial turf cleaning" },
      "Lawn Care": { href: serviceHref("lawn-care"), label: "See lawn care" },
      "Yard Cleanups": { href: serviceHref("yard-cleanup"), label: "See yard cleanups" },
    },
    photos: [
      {
        src: "/images/outdoor-pet-odor-treatment-el-paso.webp",
        width: 1200,
        height: 901,
        alt: "Paw N Scoop crew member applying a deodorizing treatment to artificial turf with a hose-end sprayer",
        caption: "Outdoor deodorizing service work. Odor results can't be photographed, so this shows the treatment being applied.",
      },
    ],
  },

  reviews: {
    heading: "Trusted by El Paso Homeowners and Businesses",
    intro: "Here's what customers mention most in their Google reviews of Paw N Scoop.",
    keywords: ["poop", "scoop", "lawn", "turf", "yard", "clean"],
    fallbackHighlights: ["Always on time", "Great communication", "Kind & professional", "Customers for years", "Faithful every other week", "Reasonably priced"],
  },

  areas: {
    heading: "Professional Yard Care Across El Paso County",
    intro: "All of our services are available throughout El Paso County. Find your community below, or view the full service area map.",
    linkLabel: (city) => `Yard care in ${city}`,
  },

  faqs: {
    heading: "Frequently Asked Questions About Paw N Scoop Services",
    items: [
      {
        q: "What outdoor maintenance services does Paw N Scoop offer?",
        a: "We offer dog poop removal, artificial turf cleaning, lawn care, yard cleanups and disinfecting & deodorizing for homes, plus commercial services that bring all five to apartment communities, HOAs, property managers and businesses.",
        links: [
          { href: serviceHref("poop-scooping"), label: "Dog poop removal" },
          { href: serviceHref("artificial-turf-cleaning"), label: "Turf cleaning" },
          { href: serviceHref("lawn-care"), label: "Lawn care" },
          { href: serviceHref("yard-cleanup"), label: "Yard cleanups" },
          { href: serviceHref("disinfecting-deodorizing"), label: "Deodorizing" },
          { href: "/commercial", label: "Commercial" },
        ],
      },
      {
        q: "Can I combine multiple services in one appointment?",
        a: "Yes. Select as many services as you need in a single quote request, and we'll confirm the plan and scheduling for your yard.",
      },
      {
        q: "Do you offer recurring yard maintenance plans?",
        a: "Yes. Dog poop removal is available weekly, bi-weekly or monthly. For other services, tell us how often you'd like service in your quote request and we'll confirm the schedule and pricing.",
        links: [{ href: serviceHref("poop-scooping"), label: "Dog poop removal plans & pricing" }],
      },
      {
        q: "Do you provide one-time cleanups?",
        a: "Yes. One-time options include our Platinum Rescue pet waste cleanup (starting at $55), yard cleanups, artificial turf cleaning, lawn mowing and deodorizing treatments.",
        links: [{ href: serviceHref("yard-cleanup"), label: "Yard cleanups" }],
      },
      {
        q: "How can I request a free estimate?",
        a: `Use our online quote request form, or call or text ${site.phone}. Select every service you're interested in and tell us about your property.`,
      },
      {
        q: "Can I send pictures of my yard for an estimate?",
        a: `Yes. Text photos of the areas that need attention to ${site.phone} or mention them in your quote request. Photos help us give you an accurate estimate.`,
      },
      {
        q: "Do you provide services for homeowners and businesses?",
        a: "Yes. We serve homeowners and commercial properties, including apartment communities, HOAs, property managers and businesses. Commercial work is quoted per property.",
        links: [{ href: "/commercial", label: "Commercial services" }],
      },
      {
        q: "What areas of El Paso do you service?",
        a: "We serve El Paso, TX and surrounding areas throughout El Paso County, including West, East and Northeast El Paso, Horizon City, Socorro, Canutillo, San Elizario, Clint and Fabens.",
        links: [{ href: "/locations", label: "See all service areas" }],
      },
      {
        q: "How does the free first scoop promotion work?",
        a: `${promo.eligibility} Commercial services are quoted per property.`,
        links: [{ href: serviceHref("poop-scooping"), label: "Dog poop removal plans" }],
      },
      {
        q: "Do I need to be home during my appointment?",
        a: "Usually not, as long as we can get into the yard. You'll get automatic reminders before visits, and poop-scooping customers get a photo of their closed gate after each visit.",
      },
    ],
  },

  finalCta: {
    heading: "Everything Your Yard Needs, All From One Local Crew",
    body: "Whether you need regular dog poop removal, professional lawn maintenance or a complete backyard transformation, Paw N Scoop makes outdoor care simple and convenient.",
    cta: QUOTE,
    secondaryCta: { kind: "phone", label: `Call ${site.phone}` },
    note: "Request multiple services in one quote through our online booking form.",
  },

  schema: { serviceType: "Yard care and outdoor cleaning services" },
};
