/**
 * ============================================================================
 *  FAQ LIBRARY: every question and answer on the site, written once.
 * ============================================================================
 *  The main FAQ page shows all published entries. Other pages pick the ones they need:
 *    pickFaqs("turf-cost", "turf-frequency")
 *
 *  - Prices, promotion terms, guarantees, hours and contact details come from lib/content.ts.
 *  - `id` is also the question's link on the FAQ page (/faq#q-turf-cost), so don't rename ids.
 *  - `status: "needs-confirmation"` keeps an entry for the owner's review. It's never shown anywhere.
 */
import { policies, promo, referral, scoopPlans, serviceHref, site, type ServiceSlug } from "@/lib/content";
import type { Faq } from "@/lib/service-pages/types";

export type FaqCategoryId =
  | "general"
  | "pricing"
  | "poop-scooping"
  | "artificial-turf-cleaning"
  | "lawn-care"
  | "yard-cleanup"
  | "disinfecting-deodorizing"
  | "commercial"
  | "scheduling"
  | "referrals";

export type FaqEntry = Faq & {
  id: string;
  category: FaqCategoryId;
  /** The service this is about, when it differs from the category. */
  service?: ServiceSlug;
  /** Extra words people might search for that aren't in the question or answer. */
  keywords?: string[];
};

export type FaqCategory = { id: FaqCategoryId; title: string; short: string; link?: { href: string; label: string } };

/** Display order. The section anchor is `faq-<id>`. */
export const faqCategories: FaqCategory[] = [
  { id: "general", title: "General", short: "General", link: { href: "/services", label: "Compare all of our services" } },
  { id: "pricing", title: "Pricing & Plans", short: "Pricing", link: { href: serviceHref("poop-scooping"), label: "Compare our dog poop-scooping plans" } },
  { id: "poop-scooping", title: "Dog Poop Scooping", short: "Poop Scooping", link: { href: serviceHref("poop-scooping"), label: "Explore our dog poop removal service" } },
  { id: "artificial-turf-cleaning", title: "Artificial Turf Cleaning", short: "Turf Cleaning", link: { href: serviceHref("artificial-turf-cleaning"), label: "Explore our professional artificial turf cleaning service" } },
  { id: "lawn-care", title: "Lawn Care", short: "Lawn Care", link: { href: serviceHref("lawn-care"), label: "Explore our lawn care service" } },
  { id: "yard-cleanup", title: "Yard Cleanups", short: "Yard Cleanups", link: { href: serviceHref("yard-cleanup"), label: "Explore our yard cleanup service" } },
  { id: "disinfecting-deodorizing", title: "Disinfecting & Deodorizing", short: "Deodorizing", link: { href: serviceHref("disinfecting-deodorizing"), label: "Explore our outdoor deodorizing service" } },
  { id: "commercial", title: "Commercial Services", short: "Commercial", link: { href: "/commercial", label: "Explore our commercial services" } },
  { id: "scheduling", title: "Scheduling & Customer Support", short: "Scheduling", link: { href: "/contact", label: "Contact Paw N Scoop" } },
  { id: "referrals", title: "Referral Program", short: "Referrals", link: { href: "/refer-a-friend", label: "See all referral rewards" } },
];

const L = {
  services: { href: "/services", label: "Compare all services" },
  scoop: { href: serviceHref("poop-scooping"), label: "Dog poop-scooping plans" },
  turf: { href: serviceHref("artificial-turf-cleaning"), label: "Artificial turf cleaning" },
  lawn: { href: serviceHref("lawn-care"), label: "Lawn care" },
  yard: { href: serviceHref("yard-cleanup"), label: "Yard cleanups" },
  deo: { href: serviceHref("disinfecting-deodorizing"), label: "Disinfecting & deodorizing" },
  commercial: { href: "/commercial", label: "Commercial services" },
  areas: { href: "/locations", label: "View our El Paso service areas" },
  contact: { href: "/contact", label: "Contact Paw N Scoop" },
  refer: { href: "/refer-a-friend", label: "See referral rewards and rules" },
  portal: { href: site.clientLoginUrl, label: "Log in to the customer portal" },
};

const { weekly, biweekly, monthly, oneTime } = scoopPlans;
const openHours = `${site.hours[0].days.toLowerCase()}, ${site.hours[0].time}`;

const library = {
  /* -------------------------------------------------------------- General */
  "services-offered": {
    category: "general",
    q: "What services does Paw N Scoop offer?",
    a: "We offer five outdoor services: dog poop scooping, artificial turf cleaning, lawn care, yard cleanups, and disinfecting & deodorizing. All five are available for homes and for commercial properties like apartment communities, HOAs and businesses.",
    links: [L.scoop, L.turf, L.lawn, L.yard, L.deo, L.commercial],
  },
  "service-areas": {
    category: "general",
    q: "Which areas of El Paso County do you serve?",
    a: "We serve West, East and Northeast El Paso, Horizon City, Socorro, Canutillo, San Elizario, Clint, Fabens and surrounding areas throughout El Paso County.",
    links: [L.areas],
    keywords: ["location", "near me", "neighborhood", "city", "map", "westside", "eastside"],
  },
  "area-not-listed": {
    category: "general",
    q: "What if my neighborhood is not listed?",
    a: `We may still be able to reach you. The neighborhoods we list are examples, not a full list. Call or text ${site.phone} with your address and we'll confirm.`,
    keywords: ["location", "area", "outside", "near me"],
  },
  "combine-services": {
    category: "general",
    q: "Can I combine multiple services?",
    a: "Yes. Select as many services as you need in one quote request and we'll put together a plan for your yard.",
    links: [L.services],
    keywords: ["bundle", "package", "together"],
  },
  "one-time-recurring": {
    category: "general",
    q: "Do you offer one-time and recurring services?",
    a: "Yes. Dog poop scooping is available weekly, bi-weekly, monthly or as a one-time cleanup. For turf cleaning, lawn care, yard cleanups and deodorizing, tell us whether you'd like a single visit or a repeat schedule and we'll confirm availability and pricing.",
    keywords: ["schedule", "how often", "maintenance", "single visit"],
  },
  "be-home": {
    category: "general",
    q: "Do I need to be home during my appointment?",
    a: "Usually not, as long as we can get into the yard. You'll get automatic reminders before visits, and poop-scooping customers get a photo of their closed gate after each visit.",
    keywords: ["away", "work", "access", "present"],
  },
  "pets-during-service": {
    category: "general",
    q: "What should I do with my pets during service?",
    a: "Let us know about your pets when you request your quote, including anything we should know about their temperament, and we'll plan the visit around them.",
    keywords: ["dog outside", "inside", "aggressive", "friendly", "puppy"],
  },
  "homes-and-businesses": {
    category: "general",
    q: "Do you provide services for homeowners and businesses?",
    a: "Yes. We serve homeowners and commercial properties, including apartment communities, HOAs, property managers and businesses. Commercial work is quoted per property.",
    links: [L.commercial],
    keywords: ["residential", "renters"],
  },
  satisfaction: {
    category: "general",
    q: "What happens if I'm not satisfied with a visit?",
    a: `Our 100% Satisfaction Guarantee has you covered. ${policies.satisfaction}`,
    keywords: ["unhappy", "complaint", "refund", "problem", "missed"],
  },

  /* -------------------------------------------------------- Pricing & plans */
  "free-scoop": {
    category: "pricing",
    service: "poop-scooping",
    q: "Is the first scoop really free?",
    a: `Yes, on eligible plans. ${promo.eligibility}`,
    links: [L.scoop],
    keywords: ["promotion", "offer", "deal", "discount", "trial", "first visit", "new customer"],
  },
  "custom-quotes": {
    category: "pricing",
    q: "How are turf cleaning, lawn care and your other services priced?",
    a: "Artificial turf cleaning, lawn care, yard cleanups, deodorizing and commercial work are priced with a free custom quote, because every property is different. The size and condition of the area, how easy it is to reach and how often you'd like service all affect the price. We confirm it with you before scheduling.",
    links: [L.turf, L.lawn, L.yard, L.deo],
    keywords: ["cost", "rates", "estimate", "how much"],
  },
  "photo-estimate": {
    category: "pricing",
    q: "Can I get an estimate by sending pictures of my yard?",
    a: `Yes. Text photos of the areas that need attention to ${site.phone} or mention them in your quote request. We'll review them, confirm the scope of work with you and send a free estimate.`,
    keywords: ["photo", "image", "text", "quote", "price"],
  },

  /* -------------------------------------------------------- Dog poop scooping */
  "scoop-cost": {
    category: "poop-scooping",
    q: "How much does pet waste removal cost in El Paso?",
    a: `${weekly.name} is $${weekly.amount} per week, ${biweekly.name} is $${biweekly.amount} per visit and ${monthly.name} is $${monthly.amount} per visit. One-time ${oneTime.name} cleanups start at $${oneTime.amount}. Our other services are quoted for your property.`,
    links: [L.scoop],
    keywords: ["pricing", "price", "rates", "dog poop removal prices", "pooper scooper"],
  },
  "scoop-frequency": {
    category: "poop-scooping",
    q: "How often should I schedule poop scooping?",
    a: "Weekly service is the most popular for busy pet homes and households with more than one dog. Bi-weekly works well for many households, and monthly is a good fit for homes with lighter needs. Not sure? Request a quote and we'll help you pick.",
    keywords: ["pooper scooper service", "schedule"],
  },
  "scoop-plans": {
    category: "poop-scooping",
    q: "Do you offer weekly, bi-weekly and monthly plans?",
    a: `Yes. Choose ${weekly.name} (every week), ${biweekly.name} (every two weeks) or ${monthly.name} (once a month). Every visit includes pet waste removal, a quick yard inspection and a gate check with photo confirmation.`,
    links: [L.scoop],
    keywords: ["recurring", "subscription", "regular", "pricing"],
  },
  "scoop-one-time": {
    category: "poop-scooping",
    q: "Do you offer one-time dog waste cleanups?",
    a: `Yes. Our ${oneTime.name} is a one-time cleanup starting at $${oneTime.amount}, great for overwhelmed yards, events and move-ins or move-outs.`,
    keywords: ["single visit", "once", "pricing", "party"],
  },
  "scoop-multiple-dogs": {
    category: "poop-scooping",
    q: "Can you clean yards with multiple dogs?",
    a: "Yes. Weekly service is a great fit for homes with more than one dog. Tell us how many dogs you have when you request your quote.",
    keywords: ["two dogs", "several", "pack"],
  },
  "scoop-surfaces": {
    category: "poop-scooping",
    q: "Can you remove dog poop from gravel, dirt, grass and artificial turf?",
    a: "Gravel, rock and dirt yards are a big part of what we do, since they're everywhere in El Paso. We also remove pet waste from artificial turf. If you have a grass lawn or a mix of surfaces, mention it in your quote request and we'll confirm the right plan.",
    links: [L.turf],
    keywords: ["rock", "desert", "natural grass", "surface", "lawn"],
  },
  "gate-security": {
    category: "poop-scooping",
    q: "How do you make sure my gate is closed after service?",
    a: `It's covered by our Gate Security Guarantee. ${policies.gate}`,
    keywords: ["lock", "latch", "escape", "safe", "photo confirmation", "open gate"],
  },
  "scoop-combine": {
    category: "poop-scooping",
    q: "Can I combine poop scooping with lawn care or turf cleaning?",
    a: "Yes. Each one is a separate service you can add to the same quote request, and the same local crew takes care of your whole yard. Deodorizing and yard cleanups can be added too.",
    links: [L.turf, L.lawn, L.deo],
    keywords: ["bundle", "together", "mowing"],
  },
  "scoop-disposal": {
    category: "poop-scooping",
    q: "What happens to the dog waste after cleanup?",
    a: "OWNER TO CONFIRM: how and where the waste is disposed of.",
    status: "needs-confirmation",
  },

  /* ------------------------------------------------- Artificial turf cleaning */
  "turf-included": {
    category: "artificial-turf-cleaning",
    q: "What does artificial turf cleaning include?",
    a: "We remove pet waste and loose debris, deep-brush the turf with commercial equipment to lift matted fibers and loosen trapped residue, then apply a sanitizing and deodorizing treatment made for artificial grass. Weeds along the edges are treated if needed.",
    links: [L.turf],
    keywords: ["professional", "process", "synthetic", "what is included"],
  },
  "turf-cost": {
    category: "artificial-turf-cleaning",
    q: "How much does artificial turf cleaning cost in El Paso?",
    a: "Artificial turf cleaning is priced with a free custom quote. The price depends on your turf's square footage and condition, how many dogs use it, the level of pet residue and odor, any weed treatment needed and how often you'd like service. Texting us a few photos helps us estimate accurately.",
    keywords: ["pricing", "price", "rates", "per square foot"],
  },
  "turf-urine-odor": {
    category: "artificial-turf-cleaning",
    q: "Can you help with pet urine odors on artificial grass?",
    a: "Yes. We clean out pet residue, brush the turf and apply a deodorizing treatment that targets odors at the source instead of masking them. How much the smell improves depends on how much residue has built up, and turf with heavy daily use may need regular cleaning to stay fresh.",
    links: [L.deo],
    keywords: ["pee", "remove", "ammonia"],
  },
  "turf-summer-smell": {
    category: "artificial-turf-cleaning",
    q: "Why does my artificial grass smell worse during hot weather?",
    a: "Heat makes odors from urine residue trapped in the turf more noticeable, and El Paso summers get very hot. Dry, dusty conditions also mean less rain to rinse the turf naturally. Regular cleaning keeps that buildup under control.",
    keywords: ["summer", "sun", "desert", "stink", "pee"],
  },
  "turf-frequency": {
    category: "artificial-turf-cleaning",
    q: "How often should artificial turf be professionally cleaned?",
    a: "It depends on how many pets use the turf and how much sun and traffic it gets. Turf that dogs use every day usually needs cleaning more often than decorative turf. Request a quote and we'll recommend a schedule for your yard.",
    keywords: ["schedule", "weekly", "monthly"],
  },
  "turf-standalone": {
    category: "artificial-turf-cleaning",
    q: "Can I book turf cleaning without recurring poop scooping?",
    a: "Yes. Artificial turf cleaning is its own service, and you don't need a scooping plan to book it. If you'd like both, you can request them together.",
    keywords: ["only", "standalone", "one-time", "plan"],
  },
  "turf-vs-deodorizing": {
    category: "artificial-turf-cleaning",
    q: "What is the difference between deep turf cleaning and deodorizing?",
    a: "Turf cleaning is a full deep clean: waste and debris removal, deep brushing, residue removal and a deodorizing treatment. Deodorizing on its own is a targeted odor treatment, without the brushing. If you're not sure which one your turf needs, send us a few photos and we'll recommend one.",
    links: [L.deo],
    keywords: ["compare", "versus", "vs"],
  },
  "turf-residue": {
    category: "artificial-turf-cleaning",
    q: "Do you remove pet waste residue from artificial grass?",
    a: "Yes. Removing pet waste and loose debris is the first step of every turf cleaning, and deep brushing loosens the residue trapped between the blades. You don't need to pick up before we arrive.",
    keywords: ["poop", "before my appointment", "prepare"],
  },
  "turf-brushing": {
    category: "artificial-turf-cleaning",
    q: "Does professional turf cleaning include deep brushing?",
    a: "Yes. We deep-brush the turf with commercial equipment, which lifts matted fibers and helps release trapped debris. It's part of every turf cleaning.",
    keywords: ["power broom", "groom", "flattened", "machine", "equipment"],
  },
  "turf-appearance": {
    category: "artificial-turf-cleaning",
    q: "Can professional cleaning improve how my artificial grass looks?",
    a: "Often, yes. Clearing debris and lifting matted fibers helps turf look cleaner and fuller. Results depend on the turf's age and condition, since very old or damaged fibers may not stand back up completely.",
    keywords: ["flattened", "flat", "restore", "worn", "fluff"],
  },
  "turf-recurring": {
    category: "artificial-turf-cleaning",
    q: "Do you offer recurring artificial turf maintenance?",
    a: "Tell us how often you'd like your turf cleaned when you request a quote, and we'll confirm availability and pricing for a repeat schedule.",
    keywords: ["monthly", "plan", "regular"],
  },
  "turf-with-scooping": {
    category: "artificial-turf-cleaning",
    q: "Can I combine turf cleaning with dog poop removal?",
    a: "Yes. A recurring dog poop-scooping plan helps keep your turf clean between deep cleanings. You can request both in the same quote.",
    links: [L.scoop],
    keywords: ["bundle", "together"],
  },
  "turf-precautions": {
    category: "artificial-turf-cleaning",
    q: "What precautions should I follow before letting pets back onto treated turf?",
    a: "Keep pets and children off the treated turf until the wait time your crew gives you has passed. It depends on the product used and comes from that product's instructions, so ask us before your visit if you need to plan around it.",
    keywords: ["safe", "safety", "chemical", "how long", "when can my dog", "dry"],
  },
  "turf-commercial": {
    category: "artificial-turf-cleaning",
    q: "Do you clean artificial turf at commercial properties?",
    a: "Yes. We clean community and commercial artificial turf for apartment communities, HOAs and businesses with deep brushing, pet residue removal and odor treatments. Commercial work is quoted per property.",
    links: [L.commercial],
    keywords: ["apartment", "hoa", "business"],
  },

  /* ---------------------------------------------------------------- Lawn care */
  "lawn-included": {
    category: "lawn-care",
    q: "What does your lawn care service include?",
    a: "Every visit covers mowing, edging along sidewalks, driveways and beds, and trimming around obstacles and hard-to-reach areas. Before we leave, we blow clippings off your walkways and driveway so nothing gets tracked inside.",
    links: [L.lawn],
    keywords: ["grass cutting", "edging", "trimming", "clippings", "maintenance"],
  },
  "lawn-cost": {
    category: "lawn-care",
    q: "How much does lawn care cost in El Paso?",
    a: "Lawn mowing is priced with a free custom quote. The price depends on your lawn's size, the current grass height and condition, how easy the yard is to access, whether you need the front yard, backyard or both, how often you'd like service and any extra cleanup. Texting us a few photos helps us estimate accurately.",
    keywords: ["pricing", "price", "rates", "mow"],
  },
  "lawn-frequency": {
    category: "lawn-care",
    q: "How often should I have my lawn mowed?",
    a: "Most lawns look best mowed every week or two while the grass is actively growing in the warm months, and less often when growth slows down in cooler weather. Request a quote and we'll recommend a schedule for your lawn.",
    keywords: ["summer", "winter", "schedule"],
  },
  "lawn-recurring": {
    category: "lawn-care",
    q: "Do you provide recurring lawn maintenance?",
    a: "Let us know whether you'd like weekly, bi-weekly or monthly service when you request your quote, and we'll confirm the schedule and pricing for your yard.",
    keywords: ["plan", "regular", "yard maintenance"],
  },
  "lawn-one-time": {
    category: "lawn-care",
    q: "Do you offer one-time lawn mowing?",
    a: "Yes. Request a one-time mow, edge and trim when you fill out your quote request, whether the lawn is overgrown or you're getting ready for a special occasion.",
    keywords: ["single", "once"],
  },
  "lawn-overgrown": {
    category: "lawn-care",
    q: "Can you handle overgrown lawns?",
    a: "Yes. We regularly cut overgrown lawns back down to a clean, even finish. Very tall or neglected grass can take more time, so it's factored into your quote.",
    keywords: ["tall", "long grass", "neglected"],
  },
  "lawn-front-back": {
    category: "lawn-care",
    q: "Do you provide front and backyard lawn care?",
    a: "Yes. Tell us whether you need the front yard, the backyard or both when you request your quote, and we'll price it accordingly.",
  },
  "lawn-with-scooping": {
    category: "lawn-care",
    q: "Can I combine lawn mowing with dog poop removal?",
    a: "Yes. You can select both services in the same quote request, and one local crew takes care of your whole yard.",
    links: [L.scoop],
    keywords: ["bundle", "together"],
  },
  "lawn-add-cleanup": {
    category: "lawn-care",
    q: "Can I add shrub trimming or a yard cleanup to my lawn service?",
    a: "Yes. Bush and shrub trimming, leaf, debris and weed removal and light branch removal are part of our separate yard cleanup service. You can add it to the same quote request.",
    links: [L.yard],
    keywords: ["bush", "hedge", "weeds"],
  },
  "lawn-vs-turf": {
    category: "lawn-care",
    q: "Is lawn care the same as artificial turf cleaning?",
    a: "No. Lawn care is for natural grass: mowing, edging and trimming. Artificial turf doesn't need mowing, but it does need debris and pet residue cleaned out and its fibers brushed, which is our artificial turf cleaning service. If you have both, request both in one quote.",
    links: [L.turf],
    keywords: ["natural", "fake", "synthetic", "difference"],
  },

  /* ------------------------------------------------------------ Yard cleanups */
  "yard-included": {
    category: "yard-cleanup",
    q: "What is included in a professional yard cleanup?",
    a: "Leaf and debris cleanup, weed removal when needed, bush and shrub trimming, light branch removal and a final blow-off of walkways and driveways. Every yard is different, so we confirm the exact scope in your quote.",
    links: [L.yard],
    keywords: ["backyard cleaning", "services"],
  },
  "yard-cost": {
    category: "yard-cleanup",
    q: "How much does a yard cleanup cost in El Paso?",
    a: "Every yard cleanup gets a free custom estimate. The price depends on the yard's size and condition, how many weeds and how much overgrowth there is, the volume of leaves and debris, any shrub trimming, how easy the areas are to reach and the labor and equipment needed. Texting us photos is the fastest way to get an accurate estimate.",
    keywords: ["pricing", "price", "rates"],
  },
  "yard-debris": {
    category: "yard-cleanup",
    q: "Do you remove weeds and yard debris?",
    a: "Yes. Leaf and debris cleanup is a core part of every yard cleanup, including the windblown trash that collects along fences and in corners. Weed removal is included when needed.",
    keywords: ["leaves", "trash", "litter", "wind"],
  },
  "yard-overgrown": {
    category: "yard-cleanup",
    q: "Can you clean an overgrown backyard?",
    a: "Yes. Overgrown, neglected yards are exactly what our cleanups are for. Heavier overgrowth takes more time, so it's reflected in your estimate.",
    keywords: ["neglected", "jungle", "tall weeds"],
  },
  "yard-gravel-dirt": {
    category: "yard-cleanup",
    q: "Do you clean gravel and dirt yards?",
    a: "Yes. Weeds in gravel and rock areas are one of the most common things we clean up. Include any dirt areas in your photos and we'll confirm them in your estimate.",
    keywords: ["rock", "desert", "weeds", "xeriscape"],
  },
  "yard-shrubs": {
    category: "yard-cleanup",
    q: "Do you offer shrub and bush trimming?",
    a: "Yes. Bush and shrub trimming is part of our yard cleanup service. Let us know which plants need attention in your quote request.",
    keywords: ["hedge", "prune", "branches"],
  },
  "yard-one-time": {
    category: "yard-cleanup",
    q: "Can I request a one-time deep cleanup?",
    a: "Yes. Most yard cleanups are one-time visits that reset the yard, whether it's overgrown, you're getting ready for an event or the seasons are changing.",
    keywords: ["single", "once", "party", "spring"],
  },
  "yard-recurring": {
    category: "yard-cleanup",
    q: "Can I schedule recurring yard maintenance afterward?",
    a: "Yes. After your cleanup, a recurring dog poop-scooping plan keeps pet waste under control, and you can ask about a recurring lawn mowing schedule in your quote. Regular upkeep helps keep the yard from getting neglected again.",
    links: [L.lawn, L.scoop],
    keywords: ["regular", "monthly"],
  },
  "yard-with-scooping": {
    category: "yard-cleanup",
    q: "Can I combine a yard cleanup with dog poop removal?",
    a: `Yes. Add our one-time ${oneTime.name} pet waste cleanup or a recurring poop-scooping plan to your yard cleanup request. Dog waste removal is a separate service, so just select both.`,
    links: [L.scoop],
    keywords: ["bundle", "together"],
  },
  "yard-front-back": {
    category: "yard-cleanup",
    q: "Can you clean my front yard and backyard?",
    a: "Yes. We clean up front yards, backyards and side yards. Tell us which areas need attention and include photos of each one.",
  },
  "yard-move": {
    category: "yard-cleanup",
    q: "Do you provide move-in and move-out yard cleanups?",
    a: "Yes. We clean up yards before a move-in, after a move-out, between rental tenants and before listing a home for sale.",
    keywords: ["rental", "landlord", "realtor", "selling", "moving"],
  },
  "yard-junk": {
    category: "yard-cleanup",
    q: "Do you remove junk or bulky debris?",
    a: `Heavy junk hauling, tree removal and major landscaping aren't part of our yard cleanup service. If you're not sure whether something counts, text a photo to ${site.phone} and we'll tell you before you book.`,
    keywords: ["haul", "furniture", "appliance", "dump", "tree"],
  },
  "yard-disposal": {
    category: "yard-cleanup",
    q: "Is debris disposal included in the estimate?",
    a: "OWNER TO CONFIRM: what happens to bagged leaves, weeds and debris (left at the curb or bin, or hauled away).",
    status: "needs-confirmation",
  },

  /* ------------------------------------------------- Disinfecting & deodorizing */
  "deo-difference": {
    category: "disinfecting-deodorizing",
    q: "What is the difference between disinfecting and deodorizing?",
    a: "Deodorizing targets odors. Sanitizing and disinfecting are about reducing germs on a surface, and what a product can claim, and on which surfaces, depends on its label. We use each product only as its label directs, and we'll explain what your treatment does when we recommend it.",
    keywords: ["sanitize", "bacteria", "versus", "vs"],
  },
  "deo-odors": {
    category: "disinfecting-deodorizing",
    q: "Can you help treat outdoor pet odors?",
    a: "Yes. We pick up pet waste, find the spots where odors build up and apply a targeted deodorizing treatment that's designed to neutralize pet odors instead of masking them. How much the smell improves depends on how much buildup there is and how heavily the area is used.",
    links: [L.deo],
    keywords: ["urine", "pee", "backyard", "smell"],
  },
  "deo-cost": {
    category: "disinfecting-deodorizing",
    q: "How much does professional yard deodorizing cost in El Paso?",
    a: "Yard deodorizing is priced with a free custom quote. The price depends on the size of the treatment area, the surface type, how many pets you have, how strong the odors are, the area's current condition and how often you'd like treatment.",
    keywords: ["pricing", "price", "rates"],
  },
  "deo-standalone": {
    category: "disinfecting-deodorizing",
    q: "Can I book deodorizing on its own?",
    a: "Yes. You can book a one-time deodorizing treatment on its own, for example before a gathering, or add it alongside our other services.",
    keywords: ["standalone", "single", "party", "only"],
  },
  "deo-with-scooping": {
    category: "disinfecting-deodorizing",
    q: "Can I combine deodorizing with recurring poop scooping?",
    a: "Yes. Select both services in your quote request and we'll put together a plan.",
    links: [L.scoop],
    keywords: ["bundle", "together", "add"],
  },
  "deo-surfaces": {
    category: "disinfecting-deodorizing",
    q: "Can you treat artificial turf and other outdoor pet areas?",
    a: "Yes. We regularly treat artificial turf and frequently used outdoor pet areas. Tell us which surfaces your problem areas are on when you request a quote, and we'll confirm the right treatment for each one. If your turf also needs brushing and residue removal, our turf cleaning service includes deodorizing.",
    links: [L.turf],
    keywords: ["patio", "concrete", "gravel", "dog run", "kennel"],
  },
  "deo-frequency": {
    category: "disinfecting-deodorizing",
    q: "How often should outdoor pet areas be deodorized?",
    a: "It depends on how many pets use the area, the surface and the season. Busy relief spots and multi-dog homes usually need treatment more often, especially in summer. Request a quote and we'll recommend a schedule for your yard.",
    keywords: ["schedule", "monthly", "weekly"],
  },
  "deo-summer": {
    category: "disinfecting-deodorizing",
    q: "Why does my backyard smell worse during summer?",
    a: "Heat makes odors from urine residue and organic buildup more noticeable, and El Paso summers are hot and dry with little rain to rinse outdoor surfaces. High-use pet spots are usually where you notice it first.",
    keywords: ["hot", "heat", "desert", "stink", "pee"],
  },
  "deo-waste-first": {
    category: "disinfecting-deodorizing",
    q: "Do you remove dog waste before applying treatments?",
    a: "Yes. We pick up pet waste first so the treatment can reach the surface where odors build up.",
    keywords: ["poop", "prepare"],
  },
  "deo-duration": {
    category: "disinfecting-deodorizing",
    q: "How long do the results typically last?",
    a: "It varies. No treatment permanently removes pet odors, because pets keep using the area. How long a yard stays fresh depends on how many pets use it, the surface, the weather and how much buildup there was. Regular waste removal and repeat treatments help keep odors under control.",
    keywords: ["permanent", "come back", "deodorizing"],
  },
  "deo-precautions": {
    category: "disinfecting-deodorizing",
    q: "What precautions should I follow after a treatment?",
    a: "We share aftercare and pet re-entry instructions for the product we used at the end of your visit. Keep pets and children off the treated area until that wait time has passed.",
    keywords: ["safe", "safety", "chemical", "how long", "when can my dog", "dry"],
  },

  /* --------------------------------------------------------------- Commercial */
  "commercial-available": {
    category: "commercial",
    q: "Do you service commercial properties?",
    a: "Yes. All five services are available for apartment communities, homeowners associations, dog-friendly businesses and other commercial outdoor spaces. Commercial work is quoted per property.",
    links: [L.commercial],
    keywords: ["commercial pet waste removal", "hoa", "property manager"],
  },
  "commercial-apartments": {
    category: "commercial",
    q: "Do you provide pet waste removal for apartment communities?",
    a: "Yes. We clean up dog areas, pet relief spots and shared green spaces at apartment communities, so the common areas stay clean for residents and their pets.",
    keywords: ["complex", "tenant", "multifamily", "property manager"],
  },
  "commercial-hoa": {
    category: "commercial",
    q: "Do you offer maintenance services for HOAs?",
    a: "Yes. We keep HOA common areas and community turf clean and fresh, with pet waste removal, turf cleaning, lawn maintenance, cleanups and deodorizing available.",
    keywords: ["homeowners association", "shared yard", "community"],
  },
  "commercial-turf": {
    category: "commercial",
    q: "Do you offer artificial turf cleaning for apartment communities and businesses?",
    a: "Yes. We clean community and commercial artificial turf with deep brushing, pet residue removal and odor treatments.",
    links: [L.turf],
    keywords: ["hoa", "shared"],
  },
  "commercial-dog-areas": {
    category: "commercial",
    q: "Can you maintain dog parks and designated pet areas?",
    a: "We clean designated dog areas and pet relief spots at apartment communities, HOAs and dog-friendly businesses. Tell us how often you need service and we'll confirm a schedule in your proposal.",
    keywords: ["dog run", "relief station", "patio"],
  },
  "commercial-deodorizing": {
    category: "commercial",
    q: "Do you offer deodorizing for shared pet areas?",
    a: "Yes. We provide outdoor deodorizing treatments for shared pet areas and community turf, applied according to each product's label instructions.",
    links: [L.deo],
    keywords: ["smell", "urine"],
  },
  "commercial-recurring": {
    category: "commercial",
    q: "Can businesses request recurring services?",
    a: "Yes. Tell us the schedule your property needs when you request a proposal, and we'll confirm availability and pricing.",
    keywords: ["weekly", "monthly", "custom schedule", "maintenance"],
  },
  "commercial-combine": {
    category: "commercial",
    q: "Can commercial customers combine multiple services?",
    a: "Yes. All five of our services are available for commercial properties, and you can combine as many as you need in one proposal.",
    keywords: ["lawn care", "bundle"],
  },
  "commercial-multiple": {
    category: "commercial",
    q: "Can you service multiple properties?",
    a: "Tell us about each property in your request. Commercial work is quoted per property, and we'll confirm scope and scheduling for each one.",
    keywords: ["portfolio", "locations"],
  },
  "commercial-cost": {
    category: "commercial",
    q: "How much does commercial pet waste removal cost?",
    a: "Commercial work is quoted per property, based on the size of the space, the number of service areas, the services you need, how often you need them and the level of pet activity. Request a proposal to get started.",
    keywords: ["pricing", "price", "rates"],
  },
  "commercial-quote": {
    category: "commercial",
    q: "How do I request a commercial quote?",
    a: `Request a proposal online or call or text ${site.phone} with your property details, and we'll prepare a customized service recommendation and estimate.`,
    links: [L.commercial],
    keywords: ["proposal", "bid", "estimate"],
  },
  "commercial-stations": {
    category: "commercial",
    q: "Do you maintain pet waste stations?",
    a: "OWNER TO CONFIRM: station emptying, bag restocking, maintenance or installation.",
    status: "needs-confirmation",
  },
  "commercial-insurance": {
    category: "commercial",
    q: "Can you provide insurance or vendor documentation?",
    a: "OWNER TO CONFIRM: insurance / certificate of insurance, W-9, vendor registration, invoicing terms.",
    status: "needs-confirmation",
  },

  /* ----------------------------------------------- Scheduling & customer support */
  "request-quote": {
    category: "scheduling",
    q: "How do I request a free quote?",
    a: `Tap Get My Free Quote, choose the services you want and tell us about your yard. You can also call or text ${site.phone}. Requesting a quote is free, and we'll confirm the price before scheduling.`,
    links: [L.contact],
    keywords: ["estimate", "book", "start", "sign up"],
  },
  "schedule-appointment": {
    category: "scheduling",
    q: "How do I schedule an appointment?",
    a: "Start with a free quote request. Once we've confirmed your quote, we set a service day that works for you, one-time or recurring.",
    keywords: ["book", "booking", "date", "day"],
  },
  reminders: {
    category: "scheduling",
    q: "Will I get a reminder before my appointment?",
    a: "Yes. You'll get automatic reminders before your visits, so you always know when we're coming.",
    keywords: ["notification", "text", "email", "when are you coming"],
  },
  "customer-portal": {
    category: "scheduling",
    q: "How do I manage appointments and pay invoices?",
    a: "Use our secure online customer portal, powered by Jobber. Once you're set up as a customer, you can log in to manage appointments and pay invoices.",
    links: [L.portal],
    keywords: ["payment", "pay", "bill", "login", "account", "client hub", "card"],
  },
  "change-appointment": {
    category: "scheduling",
    q: "What if I need to change an appointment?",
    a: `Log in to the customer portal, or call or text ${site.phone} as early as you can and we'll help you find another day.`,
    links: [L.portal],
    keywords: ["cancel", "cancellation", "reschedule", "move", "skip", "pause"],
  },
  "contact-support": {
    category: "scheduling",
    q: "How do I contact customer support?",
    a: `Call or text ${site.phone} or email ${site.email}. We're open ${openHours}, and you can request a quote online any time.`,
    links: [L.contact],
    keywords: ["phone", "hours", "open", "number", "help", "speak"],
  },
  "report-issue": {
    category: "scheduling",
    q: "How do I report a problem with my service?",
    a: `Call or text ${site.phone} within 24 hours of your visit and tell us what we missed. Photos help. We'll come back and make it right at no extra cost.`,
    keywords: ["complaint", "issue", "missed", "unhappy", "guarantee", "refund"],
  },
  "weather-policy": {
    category: "scheduling",
    q: "What happens if the weather is bad on my service day?",
    a: "OWNER TO CONFIRM: rain, wind and heat rescheduling policy.",
    status: "needs-confirmation",
  },
  "cancellation-policy": {
    category: "scheduling",
    q: "Is there a cancellation fee or contract?",
    a: "OWNER TO CONFIRM: notice period, fees, and whether recurring plans have a minimum commitment.",
    status: "needs-confirmation",
  },
  "payment-methods": {
    category: "scheduling",
    q: "Which payment methods do you accept?",
    a: "OWNER TO CONFIRM: cards, cash, checks, autopay, and when customers are charged.",
    status: "needs-confirmation",
  },
  /* ---------------------------------------------------------- Referral program */
  referral: {
    category: "referrals",
    q: "How does the Paw N Scoop referral program work?",
    a: `Recommend us to someone new. When they sign up and mention your name, and stay a paying customer for at least ${referral.qualifyDays} days, the referral counts. Rewards start with ${referral.tiers[0].reward} for your first one and grow at ${referral.tiers.slice(1, -1).map((t) => t.count).join(", ")} and ${referral.tiers.at(-1)!.count} referrals, all the way up to free scoops for life.`,
    links: [L.refer],
    keywords: ["refer a friend", "discount", "reward", "gift card", "do you offer a referral program"],
  },
  "referral-qualify": {
    category: "referrals",
    q: "When does a referral qualify?",
    a: `Once your friend has been a paying customer for at least ${referral.qualifyDays} days. They need to be a new, first-time Paw N Scoop customer, and self-referrals aren't eligible. Requesting a quote doesn't count as a referral by itself.`,
    links: [L.refer],
    keywords: ["60 days", "eligible", "count", "rules"],
  },
  "referral-credit": {
    category: "referrals",
    q: "How do I make sure I get credit for a referral?",
    a: `Ask your friend to mention your name when they sign up. You can also let us know about the referral in advance: call or text ${site.phone} or email ${site.email}.`,
    links: [L.refer],
    keywords: ["name", "tracking", "code"],
  },
  "referral-forgot": {
    category: "referrals",
    q: "What if my friend forgets to mention my name?",
    a: "If you told us about the referral in advance, you're covered. We need one or the other to give you credit, which is why we suggest sending us a quick text before your friend signs up.",
    links: [L.refer],
    keywords: ["forgot", "missed", "name"],
  },
  "referral-multiple": {
    category: "referrals",
    q: "Can I refer more than one friend?",
    a: `Yes. The program is built for it, with reward milestones at ${referral.tiers.map((t) => t.count).join(", ").replace(/, (\d+)$/, " and $1")} qualifying referrals.`,
    links: [L.refer],
    keywords: ["multiple", "limit", "how many"],
  },
  "referral-between": {
    category: "referrals",
    q: "What do I get between the main reward milestones?",
    a: `A ${referral.betweenReward} for each qualifying referral that falls between two milestones, like your second or fourth.`,
    links: [L.refer],
    keywords: ["visa", "gift card", "second"],
  },
  "referral-status": {
    category: "referrals",
    q: "How do I check on a referral or ask about my rewards?",
    a: `Call or text ${site.phone} or email ${site.email}. Referrals aren't tracked on our website, so contacting us is the way to check.`,
    links: [L.contact],
    keywords: ["status", "balance", "track", "qualified"],
  },
  "referral-first-scoop": {
    category: "referrals",
    q: "Is the free first scoop part of the referral program?",
    a: "No, it's a separate offer for new customers who start a weekly, bi-weekly or monthly poop-scooping plan. Your friend doesn't need a referral to get it.",
    links: [L.scoop],
    keywords: ["free scoop", "promotion", "first scoop"],
  },
  "referral-services": {
    category: "referrals",
    q: "Which services qualify for referral rewards?",
    a: "OWNER TO CONFIRM: does any service count (turf, lawn, one-time cleanups, commercial), or only recurring poop scooping? Does the person referring need an active plan?",
    status: "needs-confirmation",
  },
  "referral-lifetime": {
    category: "referrals",
    q: "How do lifetime rewards work?",
    a: "OWNER TO CONFIRM: do rewards stack, do the two 5% discounts add up to 10%, what 'free scoops for life' covers, and what happens after 25 referrals.",
    status: "needs-confirmation",
  },
  "referral-delivery": {
    category: "referrals",
    q: "How do I receive my free month or gift card?",
    a: "OWNER TO CONFIRM: how the free month is calculated, and how and when gift cards are sent.",
    status: "needs-confirmation",
  },
} satisfies Record<string, Omit<FaqEntry, "id">>;

export type FaqId = keyof typeof library;

const entries = new Map<string, FaqEntry>(Object.entries(library).map(([id, f]) => [id, { id, ...(f as Omit<FaqEntry, "id">) }]));
const published = [...entries.values()].filter((f) => f.status !== "needs-confirmation");

/** The chosen entries, in the order given. Unconfirmed ones are left out. */
export const pickFaqs = (...ids: FaqId[]): FaqEntry[] => ids.map((id) => entries.get(id)!).filter((f) => f.status !== "needs-confirmation");

/** Every published entry in a category. */
export const faqsIn = (category: FaqCategoryId): FaqEntry[] => published.filter((f) => f.category === category);

/** All categories with their published entries, in display order (main FAQ page). */
export const faqSections = faqCategories.map((c) => ({ ...c, items: faqsIn(c.id) }));
export type FaqSectionData = (typeof faqSections)[number];
