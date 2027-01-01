/**
 * /commercial: master-template config (B2B).
 * Primary keyword: "commercial pet waste removal El Paso, TX". Secondary: commercial yard maintenance El Paso,
 * apartment complex pet waste removal, HOA pet waste removal El Paso, commercial lawn maintenance, dog park
 * cleaning services, commercial artificial turf cleaning, pet-friendly property maintenance, commercial
 * outdoor cleaning services.
 *
 * Cannibalization guard: every service is framed for SHARED/COMMERCIAL spaces and links to its
 * residential page for details, instead of competing for residential terms.
 *
 * Verified (lib/content.ts `commercial`): serves apartment communities, HOAs and businesses (incl.
 * pet-friendly businesses, dog areas, pet relief spots, common areas, community turf); all five
 * services available; quoted per property; process (tell us → confirm scope & quote → work →
 * 24-hour guarantee). NOT claimed (open questions): insurance/COI, licensing, background checks,
 * vendor registration, invoicing/contract terms, pet waste stations, site walkthroughs, recurring
 * commercial schedules (marked CONFIRM), visit documentation, office/vet/public dog park clients.
 */
import {
  BadgeCheck,
  Building,
  Building2,
  CalendarCheck,
  ClipboardList,
  Dog,
  Droplets,
  Home,
  Leaf,
  MapPin,
  MessageCircle,
  Scissors,
  Search,
  Shovel,
  Sprout,
  Store,
  Users,
  Wrench,
} from "lucide-react";
import { serviceHref, site, stats } from "@/lib/content";
import type { ServicePageConfig } from "./types";

const PROPOSAL = { kind: "booking", label: "Request a Commercial Proposal" } as const;
const CALL = { kind: "phone", label: `Call ${site.phone}` } as const;

export const commercialPage: ServicePageConfig = {
  slug: "commercial",
  path: "/commercial",
  breadcrumbParents: [],
  name: "Commercial Services",

  seo: {
    title: "Commercial Pet Waste Removal & Yard Care in El Paso | Paw N Scoop",
    absoluteTitle: true,
    description:
      "Commercial pet waste removal and outdoor maintenance in El Paso, TX. Customized services for apartments, HOAs, property managers and businesses.",
    ogImage: {
      src: "/images/og/commercial-pet-waste-removal-el-paso.jpg",
      width: 1200,
      height: 630,
      alt: "Paw N Scoop commercial pet waste removal and yard care in El Paso, TX, for apartments, HOAs, property managers and businesses",
    },
  },

  hero: {
    eyebrow: "Commercial services",
    h1: "Commercial Pet Waste Removal & Outdoor Maintenance in El Paso, TX",
    description:
      "Professional outdoor cleaning and maintenance solutions for apartment communities, HOAs, property managers and local businesses. Paw N Scoop helps keep shared outdoor spaces clean, presentable and welcoming.",
    primaryCta: PROPOSAL,
    secondaryCta: CALL,
    showRating: true,
    image: {
      src: "/images/crew.webp",
      width: 1200,
      height: 1600,
      alt: "Paw N Scoop crew member with a scooper and waste bag on a pet waste removal job, greeted by two dogs",
    },
    imageLabel: "The Paw N Scoop crew",
    mascot: { pose: "waving", title: "Paw N Scoop's crowned schnauzer mascot" },
  },

  overview: {
    heading: "Professional Outdoor Maintenance for Commercial Properties",
    paragraphs: [
      "Shared outdoor spaces are often the first thing residents, owners and customers notice, and dog waste, pet odors and overgrowth are often what they notice first. Keeping common areas presentable usually means juggling a pet waste company, a lawn crew and someone for cleanups.",
      "Paw N Scoop simplifies that. One local team handles commercial pet waste removal, artificial turf cleaning, lawn maintenance, yard cleanups and outdoor deodorizing, all scoped and quoted for your property. You get one point of contact and one plan instead of several vendors.",
      "We focus on what property managers care about day to day: dog relief areas that don't pile up, pet areas that smell fresher, grounds that look cared for, and service on the schedule you agree to.",
    ],
    highlights: {
      heading: "What we help you manage",
      items: [
        { title: "Property appearance", body: "Clean common areas, trimmed grass and tidy grounds." },
        { title: "Dog waste in common areas", body: "Pet relief areas and shared green spaces cleared of waste." },
        { title: "Pet odors", body: "Deodorizing treatments for dog areas and community turf." },
        { title: "Resident experience", body: "Shared spaces residents and their pets actually want to use." },
        { title: "Consistent schedules", body: "Service on the schedule we agree on, confirmed in your proposal." },
        { title: "Fewer vendors", body: "Five outdoor services coordinated through one local provider." },
      ],
    },
  },

  signs: {
    heading: "Commercial Properties & Communities We Serve",
    eyebrow: "Who we serve",
    numbered: false,
    intro: "If your property has shared outdoor spaces, pets or both, we can help keep them clean.",
    items: [
      { icon: Building2, title: "Apartment communities", body: "Dog areas, pet relief spots and shared green spaces residents actually want to use." },
      { icon: Home, title: "Homeowners associations", body: "Common areas and community turf kept clean, fresh and ready for neighbors and their pets." },
      { icon: ClipboardList, title: "Property managers", body: "One local vendor for the apartments and communities you manage, quoted per property." },
      { icon: Store, title: "Pet-friendly businesses", body: "Outdoor spaces that make a great first impression on customers and their dogs." },
      { icon: Dog, title: "Community dog areas", body: "Designated dog runs and pet relief areas within your property." },
    ],
    cta: { text: "Don't see your property type? Tell us about it.", cta: PROPOSAL },
  },

  quote: {
    heading: "Customized Commercial Maintenance Plans",
    intro:
      "Commercial work is quoted per property. There's no fixed rate card. We put together a proposal based on your property, the services you need and how often you need them.",
    factorsHeading: "What goes into your proposal",
    factors: [
      "Total property size",
      "Number and size of service areas",
      "Services requested",
      "How often you need service",
      "Estimated pet activity",
      "Current property condition",
      "Accessibility",
      "Disposal needs",
      "Operational requirements",
    ],
    options: [
      { title: "One-time service", cadence: "Single visit", body: "A one-time pet waste cleanup, turf cleaning, yard cleanup or deodorizing for a property that needs a reset." },
      { title: "Recurring maintenance", cadence: "Ongoing", body: "Tell us the schedule your property needs and we'll confirm availability and pricing in your proposal." },
    ],
    photoTip: {
      title: "Request your customized proposal",
      body: `Submit your request online or call or text ${site.phone}. Including these details helps us prepare an accurate proposal. Photos of the service areas help too.`,
      cta: { kind: "booking", label: "Request a Customized Commercial Proposal" },
    },
    checklist: {
      title: "What to include",
      items: [
        "Contact name and role",
        "Company or property name",
        "Phone number and email",
        "Property address",
        "Property type and approximate size",
        "Services requested",
        "Preferred service frequency",
        "Photos of the service areas (optional)",
      ],
    },
    footnote:
      "Residential promotions, including the free first scoop, don't apply to commercial service. Commercial proposals are priced per property.",
  },

  inclusions: {
    heading: "Complete Outdoor Maintenance Solutions",
    eyebrow: "Commercial services",
    intro: "Choose one service or combine several in a single proposal. Each one links to its full service details.",
    items: [
      { icon: Shovel, title: "Commercial pet waste removal", body: "Dog waste removal from common areas, pet relief areas and shared outdoor spaces.", href: serviceHref("poop-scooping") },
      { icon: Sprout, title: "Commercial artificial turf cleaning", body: "Turf brushing, pet residue removal and odor treatments for community synthetic grass.", href: serviceHref("artificial-turf-cleaning") },
      { icon: Scissors, title: "Commercial lawn maintenance", body: "Grass cutting, edging and trimming for the outdoor areas we agree on.", href: serviceHref("lawn-care") },
      { icon: Leaf, title: "Commercial yard cleanups", body: "Weed removal, leaf and debris cleanup, shrub trimming and general outdoor refreshes.", href: serviceHref("yard-cleanup") },
      { icon: Droplets, title: "Disinfecting & deodorizing", body: "Outdoor odor treatments for shared pet areas and community turf, applied as product labels direct.", href: serviceHref("disinfecting-deodorizing") },
    ],
    guarantee: {
      title: "24-hour satisfaction guarantee",
      body: "If something isn't right, tell us within 24 hours and we'll come back and make it right at no extra cost.",
    },
  },

  advantages: {
    heading: "Why Property Managers Choose Paw N Scoop",
    intro: `A locally owned El Paso team, rated ${stats.rating.toFixed(1)} on Google.`,
    items: [
      { icon: MapPin, title: "Locally owned in El Paso", body: "A local team that knows El Paso properties, the desert climate and the dust." },
      { icon: Building, title: "Five services, one provider", body: "Pet waste, turf, lawn, cleanups and deodorizing coordinated through one company." },
      { icon: CalendarCheck, title: "Customized schedules", body: "Service frequency set around your property's pet activity and needs." },
      { icon: MessageCircle, title: "Clear communication", body: "Quick replies and a direct line to the team doing the work." },
      { icon: Wrench, title: "Professional equipment", body: "Commercial turf cleaning equipment and professional tools for mowing, trimming and cleanup." },
      { icon: Search, title: "Attention to detail", body: "Relief areas, fence lines and corners get the same care as the open spaces." },
      { icon: Users, title: "One point of contact", body: "Coordinate every outdoor service through a single, convenient provider." },
      { icon: BadgeCheck, title: "Satisfaction guarantee", body: "Tell us within 24 hours if something isn't right and we'll come back and make it right at no extra cost." },
    ],
  },

  process: {
    heading: "How Our Commercial Maintenance Service Works",
    intro: "A simple process from first contact to ongoing property care.",
    steps: [
      { title: "Tell us about your property", body: "Share the property type, the areas that need attention, the services you want and your expectations." },
      { title: "Receive a customized proposal", body: "We review your requirements and prepare a service recommendation and estimate, priced per property." },
      { title: "Schedule your maintenance", body: "We agree on the scope of work and the service schedule before we start." },
      { title: "Ongoing property care", body: "Our team completes the agreed services and keeps in touch with your designated property contact." },
    ],
  },

  gallery: {
    heading: "Professional Outdoor Maintenance & Property Transformations",
    intro:
      "Real before-and-after photos from Paw N Scoop jobs. These are residential projects shown as examples of our work, not commercial client properties.",
    category: ["Pet Waste Removal", "Artificial Turf Cleaning", "Yard Cleanups", "Lawn Care"],
    captions: {
      "Dirt backyard pet waste cleanup": "Residential example: dog waste picked up across a dirt backyard.",
      "Backyard artificial turf cleaning": "Residential example: backyard artificial turf cleared, brushed and refreshed.",
      "Gravel parkway strip cleanup": "Residential example: weeds and litter cleared from a gravel parkway strip.",
      "Side-yard lawn mowing and edging": "Residential example: an overgrown side-yard lawn mowed and edged.",
    },
  },

  reviews: {
    heading: "A Trusted Local Outdoor Maintenance Provider",
    intro: "Here's what customers mention most in their Google reviews of Paw N Scoop.",
    countNote: `Our ${stats.rating.toFixed(1)} rating and ${stats.reviewCount} reviews come from Paw N Scoop customers across all services, mostly residential. They aren't commercial client testimonials.`,
    keywords: ["reliable", "on time", "timely", "communication", "professional", "every week", "every other week"],
    fallbackHighlights: ["Always on time", "Great communication", "Kind & professional", "Customers for years", "Faithful every other week", "Reasonably priced"],
  },

  areas: {
    heading: "Commercial Outdoor Maintenance Across El Paso County",
    intro:
      "We service apartment communities, HOAs and businesses throughout El Paso County, from West El Paso to Fabens. Tell us where your property is and we'll confirm.",
    linkLabel: (city) => `Commercial service in ${city}`,
  },

  faqs: {
    heading: "Frequently Asked Questions About Commercial Services",
    items: [
      {
        q: "Do you provide pet waste removal for apartment complexes?",
        a: "Yes. We clean up dog areas, pet relief spots and shared green spaces at apartment communities, so the common areas stay clean for residents and their pets.",
      },
      {
        q: "Do you offer maintenance services for HOAs?",
        a: "Yes. We keep HOA common areas and community turf clean and fresh, with pet waste removal, turf cleaning, lawn maintenance, cleanups and deodorizing available.",
      },
      {
        q: "How much does commercial pet waste removal cost?",
        a: "Commercial work is quoted per property, based on the size of the space, the number of service areas, the services you need, how often you need them and the level of pet activity. Request a proposal to get started.",
      },
      {
        q: "Can we customize our commercial maintenance schedule?",
        a: "Tell us the schedule your property needs when you request a proposal, and we'll confirm availability and pricing.",
      },
      {
        q: "Can you provide recurring dog park cleaning?",
        a: "We clean designated dog areas and pet relief spots at apartment communities, HOAs and pet-friendly businesses. Tell us how often you need service and we'll confirm a schedule in your proposal.",
      },
      {
        q: "Can you combine lawn care and pet waste removal?",
        a: "Yes. All five of our services are available for commercial properties, and you can combine as many as you need in one proposal.",
      },
      {
        q: "Do you provide commercial artificial turf cleaning?",
        a: "Yes. We clean community and commercial artificial turf with deep brushing, pet residue removal and odor treatments.",
        links: [{ href: serviceHref("artificial-turf-cleaning"), label: "Artificial turf cleaning details" }],
      },
      {
        q: "Do you offer deodorizing for shared pet areas?",
        a: "Yes. We provide outdoor deodorizing treatments for shared pet areas and community turf, applied according to each product's label instructions.",
        links: [{ href: serviceHref("disinfecting-deodorizing"), label: "Disinfecting & deodorizing details" }],
      },
      {
        q: "Can you service multiple properties?",
        a: "Tell us about each property in your request. Commercial work is quoted per property, and we'll confirm scope and scheduling for each one.",
      },
      {
        q: "Do you maintain pet waste stations?",
        a: "OWNER TO CONFIRM: station emptying, bag restocking, maintenance or installation.",
        status: "needs-confirmation",
      },
      {
        q: "Can you provide a commercial maintenance proposal?",
        a: "Yes. Request a proposal online or call or text us with your property details, and we'll prepare a customized service recommendation and estimate.",
      },
      {
        q: "Can you provide insurance or vendor documentation?",
        a: "OWNER TO CONFIRM: insurance / certificate of insurance, W-9, vendor registration, invoicing terms.",
        status: "needs-confirmation",
      },
      {
        q: "What areas of El Paso do you service?",
        a: "We serve El Paso, TX and surrounding areas throughout El Paso County, including West, East and Northeast El Paso, Horizon City, Socorro, Canutillo, San Elizario, Clint and Fabens.",
        links: [{ href: "/locations", label: "See all service areas" }],
      },
    ],
  },

  finalCta: {
    heading: "Let's Keep Your Property Looking Its Best",
    body: "Partner with Paw N Scoop for reliable, customized outdoor maintenance designed around your property's needs. Simplify your maintenance with one local team.",
    cta: PROPOSAL,
    secondaryCta: CALL,
    note: "Customized proposals, priced per property.",
  },

  schema: {
    serviceType: "Commercial pet waste removal",
    alternateNames: ["Commercial yard maintenance", "Apartment pet waste removal", "HOA pet waste removal", "Commercial outdoor cleaning"],
    businessAudience: "Apartment communities, HOAs, property managers and businesses",
  },

  openQuestions: [
    "Insurance and vendor paperwork: do you carry general liability insurance? Can you issue a certificate of insurance, a W-9, invoices, net terms or written service agreements? That FAQ stays hidden and nothing is claimed until confirmed.",
    "Pet waste stations: do you empty stations, restock bags, maintain or install them? That FAQ stays hidden. It could become a future offering.",
    "Recurring commercial schedules (weekly, bi-weekly...): the site already had this marked to confirm. The page says schedules are confirmed in the proposal.",
    "Do you offer on-site walkthroughs before quoting? Not mentioned until confirmed.",
    "Visit documentation for property managers (photos, completion reports)? Not claimed until confirmed.",
    "Property types: can you serve office buildings, veterinary or pet care facilities, and public or city dog parks? Only apartments, HOAs, property managers, pet-friendly businesses and on-property dog areas are listed.",
    "Do you have any current commercial clients who'd allow a testimonial, a logo or a photo? The gallery is clearly labeled as residential examples.",
    "Commercial lead capture: the proposal button opens your Jobber request form. Jobber lets you add custom questions (company or property name, role, property type, size, frequency). Adding them in Jobber's settings would capture these fields without a separate form. The page currently lists them as 'What to include'.",
    "Any multi-property or volume pricing policy?",
    "A clipboard version of the schnauzer mascot would need to be designed. The page uses the original mascot for now.",
  ],
};
