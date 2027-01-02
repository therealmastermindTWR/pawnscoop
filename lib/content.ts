/**
 * ============================================================================
 *  PAW N SCOOP: SITE CONTENT
 * ============================================================================
 *  All marketing copy and data lives here so it is easy to edit.
 *
 *  Sources for business facts (keep this file in sync with them):
 *   - Google Business Profile "PawNScoop Lawn Care" (rating, hours, phone, address)
 *   - Jobber request form (services, plan names, prices, what's included)
 *   - pawnscoop.com (guarantees, first-scoop offer, customer portal)
 *
 *  `CONFIRM:` comments mark details the owner should double-check.
 * ============================================================================
 */

export type Theme = "white" | "yellow" | "black";

export const site = {
  name: "Paw N Scoop",
  legalName: "Paw N Scoop", // CONFIRM: registered legal name (e.g. "Paw N Scoop LLC")
  /** Official slogan. */
  tagline: "Pawsome Yards N Splendid Scoops",
  description:
    "Paw N Scoop provides pet waste removal, artificial turf cleaning, lawn care, yard cleanups and deodorizing for homes and commercial properties in El Paso, TX and surrounding areas.",
  /** Short footer / about blurb. */
  blurb:
    "Locally owned outdoor cleaning and yard care in El Paso, TX. Poop scooping, artificial turf cleaning, lawn care, yard cleanups and deodorizing, all from one friendly crew.",
  serviceArea: "El Paso, TX and surrounding areas throughout El Paso County",
  url: "https://www.pawnscoop.com",
  phone: "(915) 666-7272",
  phoneHref: "tel:+19156667272",
  smsHref: "sms:+19156667272",
  email: "pawnscoopep@gmail.com",
  address: {
    street: "8229 Broadway Drive",
    city: "El Paso",
    region: "TX",
    postalCode: "79915",
    country: "US",
  },
  geo: { lat: 31.8120519, lng: -106.390015 }, // from the Google Business Profile
  // Hours confirmed by the owner: every day 7:30 AM – 6:30 PM. (Update the Google Business Profile to match; it says 6:30 AM.)
  hours: [
    { days: "Every day", time: "7:30am – 6:30pm" },
    { days: "Online quote requests", time: "24/7" },
  ],
  /** Jobber request form. Every quote button opens this in a new tab. Customers pick one or more services there. */
  bookingUrl: "https://clienthub.getjobber.com/hubs/7636455e-e014-4aed-be1d-7d87f94a72cb/public/requests/4599926/new",
  clientLoginUrl: "https://clienthub.getjobber.com/client_hubs/7636455e-e014-4aed-be1d-7d87f94a72cb/login/new",
  /** Google Business Profile (reviews, directions). */
  googleProfileUrl: "https://share.google/PYkCAC34ZfXHy9eJH",
  /** Opens Google's "write a review" box for Paw N Scoop. */
  googleReviewUrl: "https://g.page/r/CXesWgpcQ8vGEAE/review",
  /** YouTube/Vimeo *embed* URL. The "Watch how it works" button only appears when this is set. */
  videoUrl: "",
  /**
   * Social profiles. Only links listed here are shown. Add real profile URLs, e.g.
   * { label: "Facebook", href: "https://facebook.com/yourpage", icon: "facebook" }
   */
  social: [] as { label: string; href: string; icon: "facebook" | "instagram" | "tiktok" }[],
};

/**
 * Google rating + review count: the ONE place to update them. Every rating/count on the site
 * (hero, trust bar, slider tile, counters, review sections, service pages) reads from here.
 * When GOOGLE_PLACES_API_KEY is set, review sections use Google's live numbers instead.
 */
const GOOGLE_RATING = 5.0;
const GOOGLE_REVIEW_COUNT = 41; // checked on the Google Business Profile, Jan 1 2027

export const stats = {
  rating: GOOGLE_RATING,
  reviewCount: GOOGLE_REVIEW_COUNT,
};

/**
 * What customers mention in their Google reviews (summarized, not quoted).
 * Live review text is pulled from Google automatically when GOOGLE_PLACES_API_KEY is set
 * (see lib/google-reviews.ts).
 */
export const reviewHighlights = [
  { icon: "clock", title: "Always on time", body: "Customers keep calling out how timely and dependable the visits are." },
  { icon: "message", title: "Great communication", body: "Quick replies and clear updates, so you always know when we've been by." },
  { icon: "heart", title: "Kind & professional", body: "A friendly, respectful crew that treats your yard (and pups) right." },
  { icon: "tag", title: "Reasonably priced", body: "Reviewers say the service is an excellent value for what you get." },
  { icon: "calendar", title: "Faithful every other week", body: "Bi-weekly customers say we show up like clockwork, visit after visit." },
  { icon: "trophy", title: "Customers for years", body: "Some of our clients have trusted us with their yards for two years and counting." },
];

/**
 * Real customer testimonials, word for word, used when live Google reviews aren't configured.
 * Only add a review the customer actually wrote, with its real name and rating. Never edit or invent one.
 * { author: "First L.", rating: 5, text: "...", when: "2 months ago" }
 */
export const testimonials: { author: string; authorUrl?: string; rating: number; text: string; when: string }[] = [];

/** First-scoop offer, as stated on pawnscoop.com. Applies to recurring poop-scooping plans only. */
export const promo = {
  short: "Free first scoop with a weekly, bi-weekly or monthly plan",
  headline: "Your first scoop is on us.",
  eligibility:
    "Free first scoop applies to new weekly, bi-weekly and monthly poop-scooping plans. One-time cleanups, turf cleaning, lawn care, yard cleanups and deodorizing are quoted separately.", // CONFIRM: "new" customers only?
};

/** Poop-scooping plan names and prices, as on the Jobber request form: the ONE place to change them. */
export const scoopPlans = {
  weekly: { name: "Weekly Deluxe", amount: 25, price: "$25/week", cadence: "Every week" },
  biweekly: { name: "Bi-Weekly Elite", amount: 42, price: "$42/visit", cadence: "Every two weeks" },
  monthly: { name: "Monthly Prestige", amount: 75, price: "$75/visit", cadence: "Once a month" },
  oneTime: { name: "Platinum Rescue", amount: 55, price: "Starting at $55", cadence: "One-time cleanup" },
};

/** The satisfaction policy's terms, in the one wording every page uses ("Tell us ...", "Let us know ..."). */
const SATISFACTION_TERMS = "within 24 hours and we'll come back and make it right at no extra cost.";

/** Published guarantees, worded once and reused on every page. */
export const policies = {
  satisfactionTerms: SATISFACTION_TERMS,
  satisfaction: `Let us know ${SATISFACTION_TERMS}`,
  gate: "We double-check every gate before we leave and send you a photo confirmation after each visit.",
};

/** Starter text for "send us pictures" buttons. It only opens the customer's messaging app; they review and send it themselves. */
export const photoEstimateText = "Hi Paw N Scoop! I'm interested in receiving a free estimate. I can send pictures of the area that needs service.";

/** SMS link with a prefilled message. "?&body=" works on both iPhone and Android. */
export const smsLink = (body: string) => `${site.smsHref}?&body=${encodeURIComponent(body)}`;

export const hero = {
  headlineLines: ["El Paso's Crew for Pet Waste Removal,", "Artificial Turf Cleaning & Yard Care"],
  subtitle: "Locally owned in El Paso, TX",
  description:
    "Professional pet waste removal, artificial turf cleaning, lawn care, yard cleanups, and deodorizing for residential and commercial properties throughout El Paso County.",
};

/**
 * Hero photo strip (auto-scrolling carousel under the hero).
 * Add real Paw N Scoop photos (team, truck, yards, happy pups) as { kind: "photo", ... } entries.
 */
export type HeroTile =
  | { kind: "photo"; src: string; alt: string; tag?: string }
  | { kind: "mascot" }
  | { kind: "logo" }
  | { kind: "reviews" }
  | { kind: "service"; slug: ServiceSlug };

// Each service tile sits next to a photo of that service, so the strip works as a quick visual tour.
export const heroTiles: HeroTile[] = [
  { kind: "photo", src: "/images/crew.webp", alt: "Paw N Scoop crew member on the job with a scooper, greeted by two friendly dogs", tag: "On the job" },
  { kind: "service", slug: "poop-scooping" },
  { kind: "logo" },
  { kind: "photo", src: "/images/artificial-turf-cleaning-after-clear-el-paso.webp", alt: "Clean artificial turf after a Paw N Scoop turf cleaning", tag: "After turf cleaning" },
  { kind: "service", slug: "artificial-turf-cleaning" },
  { kind: "mascot" },
  { kind: "reviews" },
  { kind: "service", slug: "lawn-care" },
  { kind: "photo", src: "/images/yard-cleanup-after-clear-el-paso.webp", alt: "Gravel parkway strip after a Paw N Scoop yard cleanup", tag: "After yard cleanup" },
  { kind: "service", slug: "yard-cleanup" },
  { kind: "photo", src: "/images/outdoor-pet-odor-treatment-el-paso.webp", alt: "Deodorizing treatment being sprayed on turf", tag: "Deodorizing" },
  { kind: "service", slug: "disinfecting-deodorizing" },
];

export const marqueeWords = ["Pawsome Yards N Splendid Scoops", "Poop Scooping", "Turf Cleaning", "Lawn Care", "Yard Cleanups", "Deodorizing"];

/* ---------------------------------------------------------------------------
 * SERVICES
 * ------------------------------------------------------------------------- */

export type ServiceSlug = "poop-scooping" | "artificial-turf-cleaning" | "lawn-care" | "yard-cleanup" | "disinfecting-deodorizing";
export type ServiceIcon = "shovel" | "sprout" | "scissors" | "leaf" | "spray";

export type Service = {
  slug: ServiceSlug;
  name: string;
  /** One-line summary for cards and menus. */
  summary: string;
  icon: ServiceIcon;
  /** Real Paw N Scoop photo for the service card. Leave undefined until you have one (an illustrated panel shows instead). */
  image?: { src: string; alt: string };
  seo: { title: string; description: string };
  h1: string;
  intro: string;
  overview: string[];
  includes: string[];
  benefits: { title: string; body: string }[];
  process: { title: string; body: string }[];
  /** Prices exactly as listed on the Jobber request form. */
  pricing?: { name: string; price: string; detail: string }[];
  /** Matches `transformations[].category` to show before & after photos on the page. */
  galleryCategory?: TransformationCategory;
  mascot: "waving" | "sniffing" | "scooper" | "celebrating";
};

export const services: Service[] = [
  {
    slug: "poop-scooping",
    name: "Dog Poop Scooping",
    summary: "Weekly, bi-weekly, monthly and one-time pet waste removal for El Paso homes.",
    icon: "shovel",
    image: { src: "/images/crew.webp", alt: "Paw N Scoop crew member scooping a yard, with two friendly dogs saying hello" },
    seo: {
      title: "Poop Scooping & Dog Poop Removal in El Paso, TX",
      description:
        "Weekly, bi-weekly, monthly and one-time dog poop removal in El Paso, TX. Gate checked every visit and your first scoop free on recurring plans. Free quote.",
    },
    h1: "Dog Poop Scooping in El Paso, TX",
    intro:
      "Paw N Scoop is El Paso's locally owned pet waste removal crew. We pick up the dog poop in your yard on a schedule that fits your life, so your family and pets can enjoy the yard again.",
    overview: [
      "Choose a recurring plan and we'll come by every week, every two weeks or once a month to remove all the pet waste in your yard. Every visit includes a quick yard inspection and a secure gate check before we leave.",
      "Yard got out of hand? Our one-time Platinum Rescue cleanup resets an overwhelmed yard in a single visit. It's perfect before a party, after a busy stretch, or for a move-in or move-out.",
    ],
    includes: [
      "Complete pet waste removal",
      "Yard inspection every visit",
      "Secure gate check + photo confirmation",
      "Weekly, bi-weekly or monthly plans",
      "One-time cleanups for overwhelmed yards",
      "Pet-friendly crew",
    ],
    benefits: [
      { title: "Get your weekends back", body: "No more poop patrol. We handle the dirtiest yard chore so you don't have to." },
      { title: "A yard you can actually use", body: "Kids can play, pets can run and guests can walk across the yard without watching their step." },
      { title: "Peace of mind at the gate", body: "Our Gate Security Guarantee: we double-check every gate and send a photo after each visit." },
      { title: "Satisfaction guaranteed", body: `Not happy with a visit? Tell us ${policies.satisfactionTerms}` },
    ],
    process: [
      { title: "Pick your plan", body: "Book an appointment online and choose weekly, bi-weekly, monthly or a one-time cleanup." },
      { title: "We confirm & schedule", body: "We confirm your quote and set your service day. You'll get automatic reminders before visits." },
      { title: "We scoop the whole yard", body: "We remove all the pet waste, inspect the yard and double-check your gate." },
      { title: "Photo confirmation", body: "You get a photo of your closed gate, and your yard is ready to enjoy." },
    ],
    pricing: [
      { name: scoopPlans.weekly.name, price: scoopPlans.weekly.price, detail: "Our signature weekly visit for busy pet homes." },
      { name: scoopPlans.biweekly.name, price: scoopPlans.biweekly.price, detail: "Dependable visits every two weeks." },
      { name: scoopPlans.monthly.name, price: scoopPlans.monthly.price, detail: "A professional monthly cleanup for lighter needs." },
      { name: scoopPlans.oneTime.name, price: scoopPlans.oneTime.price, detail: "One-time cleanup for overwhelmed yards, events and move-ins/move-outs." },
    ],
    galleryCategory: "Pet Waste Removal",
    mascot: "scooper",
  },
  {
    slug: "artificial-turf-cleaning",
    name: "Artificial Turf Cleaning",
    summary: "Deep brushing, pet residue removal, sanitizing and deodorizing for artificial grass.",
    icon: "sprout",
    image: { src: "/images/artificial-turf-cleaning-el-paso-tx.webp", alt: "Freshly cleaned artificial turf in an El Paso backyard" },
    seo: {
      title: "Artificial Turf & Grass Cleaning in El Paso, TX",
      description:
        "Artificial grass cleaning in El Paso, TX: deep turf brushing, pet waste residue removal, sanitizing and deodorizing with pet and family safe products.",
    },
    h1: "Artificial Turf Cleaning in El Paso, TX",
    intro:
      "Artificial grass is low-maintenance, not no-maintenance. Between pets, play and El Paso's heat, residue and odors build up in turf over time. Our professional turf cleaning brings it back to fresh.",
    overview: [
      "We use commercial cleaning equipment to deep-brush your turf, lift matted fibers and remove pet waste residue that gets trapped between the blades.",
      "Then we apply a professional sanitizing and deodorizing treatment using turf-safe, pet and family safe products to knock out odors and bacteria. If weeds have crept in around the edges, we treat those too.",
    ],
    includes: [
      "Deep turf brushing",
      "Pet waste residue removal",
      "Professional sanitizing treatment",
      "Turf deodorizing",
      "Weed treatment (if needed)",
      "Artificial grass refresh",
      "Pet & family safe products",
    ],
    benefits: [
      { title: "Fresher-smelling turf", body: "Deodorizing goes after the source of pet odors instead of masking them." },
      { title: "A cleaner play area", body: "Sanitizing treatment helps eliminate bacteria where your kids and pets spend time." },
      { title: "Turf that looks newer", body: "Deep brushing lifts flattened fibers so your artificial grass looks fuller again." },
      { title: "Safe for the whole family", body: "We use turf-safe, pet and family safe products." },
    ],
    process: [
      { title: "Clear the surface", body: "We remove pet waste and loose debris so the cleaning can reach the turf itself." },
      { title: "Deep brush", body: "Commercial equipment brushes the turf to lift fibers and loosen trapped residue." },
      { title: "Sanitize & deodorize", body: "We apply a professional sanitizing and deodorizing treatment with turf-safe products." },
      { title: "Weed treatment & refresh", body: "Weeds are treated if needed and your turf gets a final refresh." },
    ],
    galleryCategory: "Artificial Turf Cleaning",
    mascot: "sniffing",
  },
  {
    slug: "lawn-care",
    name: "Lawn Care",
    summary: "Lawn mowing, grass edging and trimming to keep your lawn neat and healthy-looking.",
    icon: "scissors",
    image: { src: "/images/lawn-mowing-el-paso-tx.webp", alt: "Green, neatly mowed side-yard lawn beside a stone wall" },
    seo: {
      title: "Lawn Care & Lawn Mowing in El Paso, TX",
      description:
        "Lawn mowing, grass edging and trimming in El Paso, TX from a local, pet-friendly crew. Keep your lawn neat and tidy. Request a free lawn care quote.",
    },
    h1: "Lawn Care in El Paso, TX",
    intro:
      "A neat lawn makes the whole home look cared for. Paw N Scoop mows, edges and trims your grass so your yard looks sharp and stays ready to enjoy.",
    overview: [
      "We mow your lawn, edge along walkways, driveways and beds, and trim the grass we can't reach with the mower for a clean, finished look.",
      "When we're done, we blow clippings off your walkways and driveway so nothing gets tracked inside. And because we're a pet-friendly crew, your dogs are in good hands.",
    ],
    includes: [
      "Lawn mowing",
      "Grass edging",
      "Grass trimming",
      "Walkway & driveway blow-off",
      "General lawn maintenance",
      "Pet-friendly service",
    ],
    benefits: [
      { title: "Instant curb appeal", body: "Freshly mowed grass and crisp edges make your home look its best." },
      { title: "More free time", body: "Skip the mowing, edging and cleanup. We'll take care of it." },
      { title: "One crew for the whole yard", body: "Pair lawn care with poop scooping or a yard cleanup in the same quote request." },
      { title: "Pet-friendly from start to finish", body: "We work around your pets with care and leave the yard tidy behind us." },
    ],
    process: [
      { title: "Tell us about your lawn", body: "Request a free quote and select lawn care. Add any details about your yard." },
      { title: "We confirm your quote", body: "We confirm pricing and schedule a time that works for you." },
      { title: "Mow, edge & trim", body: "We mow, edge along hard surfaces and trim for a clean, even finish." },
      { title: "Clean finish", body: "Clippings are blown off walkways and driveways before we leave." },
    ],
    galleryCategory: "Lawn Care",
    mascot: "waving",
  },
  {
    slug: "yard-cleanup",
    name: "Yard Cleanups",
    summary: "Backyard cleanups: leaves, debris, weeds, shrub trimming and light branch removal.",
    icon: "leaf",
    image: { src: "/images/front-yard-gravel-cleanup-el-paso.webp", alt: "Gravel parkway strip after a Paw N Scoop yard cleanup" },
    seo: {
      title: "Yard & Backyard Cleanup Services in El Paso, TX",
      description:
        "Backyard cleanup in El Paso, TX: leaf and debris cleanup, weed removal, bush and shrub trimming and light branch removal. Request a free quote.",
    },
    h1: "Yard Cleanups in El Paso, TX",
    intro:
      "Whether your yard got away from you or you're getting ready for guests, a move or a new season, Paw N Scoop clears it out so your outdoor space is usable again.",
    overview: [
      "A yard cleanup tackles the build-up: leaves and debris, weeds, overgrown bushes and shrubs, and light branches that have come down.",
      "We finish by blowing off your walkways and driveway, so the whole property looks clean, not just the backyard.",
    ],
    includes: [
      "Leaf & debris cleanup",
      "Weed removal (if needed)",
      "Bush & shrub trimming",
      "Light branch removal",
      "Walkway & driveway blow-off",
      "General outdoor property cleanup",
    ],
    benefits: [
      { title: "Your space, back", body: "Turn an overgrown, cluttered yard into a place you want to spend time again." },
      { title: "Ready for anything", body: "Get guest-ready for a party, list-ready for a sale or move-in ready for a new home." },
      { title: "Safer footing", body: "Clearing debris and branches makes the yard nicer for kids and pets to run around." },
      { title: "Done in one visit", body: "One crew handles the leaves, weeds, trimming and cleanup together." },
    ],
    process: [
      { title: "Show us the yard", body: "Request a free quote and tell us what needs attention." },
      { title: "We confirm the plan", body: "We confirm your quote and schedule your cleanup." },
      { title: "Clear & trim", body: "We clean up leaves and debris, remove weeds and trim bushes and shrubs." },
      { title: "Final blow-off", body: "Walkways and driveways are blown clean so the whole property looks finished." },
    ],
    galleryCategory: "Yard Cleanups",
    mascot: "celebrating",
  },
  {
    slug: "disinfecting-deodorizing",
    name: "Disinfecting & Deodorizing",
    summary: "Sanitizing and odor treatments for pet areas, yards and artificial turf.",
    icon: "spray",
    image: { src: "/images/outdoor-pet-odor-treatment-el-paso.webp", alt: "Paw N Scoop crew member spraying a deodorizing treatment across artificial turf" },
    seo: {
      title: "Yard Deodorizing & Pet Odor Removal in El Paso, TX",
      description:
        "Pet odor removal and yard deodorizing in El Paso, TX. Sanitizing and deodorizing treatments for pet areas and artificial turf. Pet and family safe.",
    },
    h1: "Disinfecting & Deodorizing in El Paso, TX",
    intro:
      "Even after the poop is picked up, pet odors can linger, especially in El Paso's summer heat. Our sanitizing and deodorizing treatments go after the source of the smell so your yard stays fresh.",
    overview: [
      "We treat the spots your pets use most with a professional sanitizing and deodorizing treatment. It's a targeted odor treatment, separate from a full turf deep clean.",
      "Add it to a recurring poop-scooping plan or an artificial turf cleaning to keep odors from coming back.",
    ],
    includes: [
      "Outdoor odor control",
      "Pet-related odor treatment",
      "Artificial turf deodorizing",
      "Sanitizing treatment for pet areas",
      "Pet & family safe products",
    ],
    benefits: [
      { title: "Enjoy your yard again", body: "Spend time outside without the lingering pet smell." },
      { title: "Targets the source", body: "Treatments are designed to eliminate odors, not just cover them up." },
      { title: "Cleaner pet areas", body: "Sanitizing helps knock out bacteria in the spots your pets use most." },
      { title: "Pairs with any plan", body: "Add it to poop scooping or turf cleaning for a fresher yard all year." },
    ],
    process: [
      { title: "Pick up first", body: "We remove pet waste so the treatment can work where it matters." },
      { title: "Find the problem spots", body: "We focus on the areas your pets use most and where odors build up." },
      { title: "Treat", body: "A sanitizing and deodorizing treatment is applied using pet and family safe products." },
      { title: "Keep it fresh", body: "Pair with recurring scooping or turf cleaning to stop odors from coming back." },
    ],
    galleryCategory: "Outdoor Deodorizing",
    mascot: "sniffing",
  },
];

/** Homepage service cards, all in one style. The first two (the flagships) sit on the larger top row. */
export type HomeServiceCard = {
  slug: ServiceSlug;
  body: string;
  points: string[];
  note: string;
  /** Marks the note as the free-first-scoop promotion (poop scooping only). */
  promo?: boolean;
  cta: string;
  image: { src: string; alt: string; position?: string };
};
export const homeServiceCards: HomeServiceCard[] = [
  {
    slug: "poop-scooping",
    body: "Professional pet waste removal on a schedule that fits your yard, so you never have to do the pooper scooper job again.",
    points: [`Weekly, bi-weekly and monthly plans from ${scoopPlans.weekly.price}`, "One-time cleanups for yards that got out of hand", "Gates double-checked, with a photo after each visit"],
    note: "First scoop free with a new weekly, bi-weekly or monthly poop-scooping plan.",
    promo: true,
    cta: "See poop scooping plans",
    image: { src: "/images/crew.webp", alt: "Paw N Scoop crew member with a scooper and bag, greeted by two dogs", position: "50% 38%" },
  },
  {
    slug: "artificial-turf-cleaning",
    body: "A deep clean for artificial grass that's collected pet residue, dust and odors. It's a full service of its own, no scooping plan needed.",
    points: ["Deep brushing that lifts matted turf fibers", "Pet waste and residue removal", "Odor treatment that targets the source"],
    note: "Priced with a free custom quote based on your turf's size and condition.",
    cta: "See artificial turf cleaning",
    image: { src: "/images/artificial-turf-cleaning-el-paso-tx.webp", alt: "Backyard artificial turf in El Paso after a Paw N Scoop turf cleaning", position: "50% 70%" },
  },
  {
    slug: "lawn-care",
    body: "Mowing, edging and trimming that keep your lawn neat and healthy-looking.",
    points: ["Lawn mowing and grass trimming", "Edging along walkways and beds", "Clippings blown off hard surfaces"],
    note: "Priced with a free custom quote for your lawn.",
    cta: "See lawn care",
    image: { src: "/images/lawn-mowing-el-paso-tx.webp", alt: "Green, neatly mowed side-yard lawn beside a stone wall" },
  },
  {
    slug: "yard-cleanup",
    body: "A full reset for overgrown or cluttered yards, front or back.",
    points: ["Leaf and debris cleanup", "Weed removal when needed", "Shrub trimming and light branches"],
    note: "Priced with a free custom quote for your yard.",
    cta: "See yard cleanups",
    image: { src: "/images/front-yard-gravel-cleanup-el-paso.webp", alt: "Gravel parkway strip after a Paw N Scoop yard cleanup" },
  },
  {
    slug: "disinfecting-deodorizing",
    body: "Sanitizing and odor treatments for the spots your pets use most.",
    points: ["Pet odor treatment for yards and turf", "Sanitizing for pet areas", "Pet and family safe products"],
    note: "Priced with a free custom quote for your space.",
    cta: "See deodorizing",
    image: { src: "/images/outdoor-pet-odor-treatment-el-paso.webp", alt: "Paw N Scoop crew member spraying a deodorizing treatment across artificial turf" },
  },
];

export const serviceHref = (slug: ServiceSlug) => `/services/${slug}`;

/** Commercial properties (owner confirmed Paw N Scoop serves them). All five services are available. */
export const commercial = {
  seo: {
    title: "Commercial Yard Care & Pet Waste Removal in El Paso, TX",
    description:
      "Pet waste removal, artificial turf cleaning, lawn care, yard cleanups and deodorizing for apartments, HOAs and businesses in El Paso, TX. Free quote.",
  },
  h1: "Commercial Yard Care in El Paso, TX",
  intro:
    "Paw N Scoop keeps shared outdoor spaces clean for apartment communities, HOAs and businesses across El Paso County, with the same five services our residential customers love.",
  audiences: [
    { title: "Apartment communities", body: "Dog areas, pet relief spots and shared green spaces your residents actually want to use." },
    { title: "HOAs", body: "Common areas and community turf kept clean, fresh and ready for neighbors and their pets." },
    { title: "Businesses", body: "Pet-friendly businesses and outdoor spaces that make a great first impression on customers." },
  ],
  process: [
    { title: "Tell us about the property", body: "Request a free quote and share the property type, the areas that need attention and the services you want." },
    { title: "We confirm scope & quote", body: "Commercial work is quoted per property. We confirm the plan, pricing and schedule with you." },
    { title: "We get to work", body: "Our crew handles poop scooping, turf cleaning, lawn care, cleanups or deodorizing on the schedule we agree on." },
    { title: "Satisfaction guaranteed", body: `If something isn't right, tell us ${policies.satisfactionTerms}` },
  ],
};

export const nav = {
  services: services.map((s) => ({ label: s.name, href: serviceHref(s.slug), blurb: s.summary })),
  commercial: { label: "Commercial", href: "/commercial", blurb: "Yard care for apartments, HOAs & businesses" },
  main: [
    { label: "FAQ", href: "/faq" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Refer a Friend", href: "/refer-a-friend" },
  ],
};

/** Homepage "How it works" (service pages use each service's own `process`). */
export const steps = [
  { title: "Request Your Free Quote", body: "Tap Get My Free Quote and pick one or more services in our quick online request form." },
  { title: "We Confirm & Schedule", body: "We confirm your quote and set a service day that works for you, one-time or recurring." },
  { title: "We Get to Work", body: "Our pet-friendly crew cleans, scoops, mows or treats your yard and double-checks your gate." },
  { title: "Enjoy Your Yard", body: "Bare feet, backyard BBQs, zoomies. Your yard is officially back in business." },
];

export const features = [
  { icon: "users", title: "Locally Owned", body: "Owned and run right here in El Paso since 2024, caring for yards across El Paso County." },
  { icon: "calendar", title: "Flexible Scheduling", body: "Convenient one-time and recurring service options." },
  { icon: "paw", title: "Complete Yard Care", body: "Five outdoor cleaning and maintenance services from one local company." },
  { icon: "file", title: "Easy Online Quotes", body: "Request a free quote for your property online in minutes." },
  { icon: "badge", title: "Satisfaction Guarantee", body: `Not happy? Tell us ${policies.satisfactionTerms}` },
  { icon: "camera", title: "Gate Security", body: "Every gate double-checked, with a photo confirmation after each visit." },
];

/* ---------------------------------------------------------------------------
 * BEFORE & AFTER
 * ------------------------------------------------------------------------- */

export type TransformationCategory = "Pet Waste Removal" | "Artificial Turf Cleaning" | "Lawn Care" | "Yard Cleanups" | "Outdoor Deodorizing";

type TransformationBase = {
  category: TransformationCategory;
  title: string;
  /** What was done. Verified details only: add a neighborhood only if it's confirmed for that job. */
  caption?: string;
};

/** Either two separate photos (shown as a drag slider) or one ready-made side-by-side image. */
export type Transformation =
  | (TransformationBase & { before: { src: string; alt: string }; after: { src: string; alt: string } })
  | (TransformationBase & {
      composite: { src: string; alt: string };
      /**
       * Crops of the same photos for the small drag sliders, taken from the parts the printed logo doesn't cover
       * (left of "before", right of "after"), so the two sides don't line up exactly. With clean original photos,
       * use `before`/`after` above instead and drop this.
       */
      slider?: { before: { src: string; alt: string }; after: { src: string; alt: string } };
    });

/**
 * Genuine Paw N Scoop work photos only. Categories with no photos are hidden automatically.
 * To add more: put the photos in /public/images and add an entry below.
 */
export const transformations: Transformation[] = [
  {
    category: "Pet Waste Removal",
    title: "Dirt backyard pet waste cleanup",
    caption: "Dog waste picked up across the whole backyard.",
    before: { src: "/images/scoop-before.webp", alt: "Before: El Paso dirt backyard with dog waste scattered between the water bowls" },
    after: { src: "/images/scoop-after-clean.webp", alt: "After: the dirt backyard with all the dog waste picked up by Paw N Scoop" },
  },
  {
    category: "Artificial Turf Cleaning",
    title: "Backyard artificial turf cleaning",
    caption: "Debris cleared and the artificial grass cleaned.",
    composite: {
      src: "/images/artificial-grass-cleaning-before-after.webp",
      alt: "Before and after: artificial turf in an El Paso backyard, covered in debris before and clean after Paw N Scoop's turf cleaning",
    },
    slider: {
      before: { src: "/images/artificial-turf-cleaning-before-clear-el-paso.webp", alt: "Before: backyard artificial turf with debris and a tarp on it" },
      after: { src: "/images/artificial-turf-cleaning-after-clear-el-paso.webp", alt: "After: the same artificial turf cleared and clean" },
    },
  },
  {
    category: "Yard Cleanups",
    title: "Gravel parkway strip cleanup",
    caption: "Weeds and litter removed from the strip along the street.",
    composite: {
      src: "/images/weed-removal-gravel-yard-el-paso.webp",
      alt: "Before and after: weedy gravel parkway strip with litter, then cleared of weeds and debris by Paw N Scoop",
    },
    slider: {
      before: { src: "/images/yard-cleanup-before-clear-el-paso.webp", alt: "Before: gravel parkway strip with weeds and litter" },
      after: { src: "/images/yard-cleanup-after-clear-el-paso.webp", alt: "After: the gravel strip cleared of weeds and litter" },
    },
  },
  {
    category: "Lawn Care",
    title: "Side-yard lawn mowing and edging",
    caption: "Grass mowed and the brick border edged.",
    composite: {
      src: "/images/side-yard-lawn-mowing-before-after.webp",
      alt: "Before and after: an overgrown, uneven side-yard lawn, then freshly mowed with clean edges by Paw N Scoop",
    },
    slider: {
      before: { src: "/images/lawn-mowing-before-clear-el-paso.webp", alt: "Before: uneven side-yard lawn growing past its brick edging" },
      after: { src: "/images/lawn-mowing-after-clear-el-paso.webp", alt: "After: the side-yard lawn mowed with a clean brick edge" },
    },
  },
  // { category: "Outdoor Deodorizing", ... }
];

/* ---------------------------------------------------------------------------
 * SERVICE AREAS
 * ------------------------------------------------------------------------- */

export type Location = {
  slug: string;
  city: string;
  region: string;
  /** position on the decorative map, 0–100 */
  pin: { x: number; y: number };
};

// CONFIRM: only list communities Paw N Scoop actually serves.
export const locations: Location[] = [
  { slug: "west-el-paso", city: "West El Paso", region: "TX", pin: { x: 30, y: 40 } },
  { slug: "northeast-el-paso", city: "Northeast El Paso", region: "TX", pin: { x: 50, y: 22 } },
  { slug: "east-el-paso", city: "East El Paso", region: "TX", pin: { x: 62, y: 46 } },
  { slug: "horizon-city", city: "Horizon City", region: "TX", pin: { x: 80, y: 54 } },
  { slug: "socorro", city: "Socorro", region: "TX", pin: { x: 64, y: 66 } },
  { slug: "canutillo", city: "Canutillo", region: "TX", pin: { x: 18, y: 18 } },
  { slug: "san-elizario", city: "San Elizario", region: "TX", pin: { x: 72, y: 76 } },
  { slug: "clint", city: "Clint", region: "TX", pin: { x: 84, y: 70 } },
  { slug: "fabens", city: "Fabens", region: "TX", pin: { x: 90, y: 82 } },
];

export type ReferralTier = { count: number; reward: string };

/**
 * Referral program (provided by the owner): the ONE place for its rewards, rules and messages.
 * Open questions for the owner (never stated on the site until answered): do rewards stack, how the two lifetime
 * discounts combine, which services/plans count, must the referrer be an active customer, how the free month is valued,
 * what happens after 25, and how gift cards are delivered.
 */
export const referral = {
  headline: "Refer friends. Earn rewards.",
  intro:
    "Love your clean yard? Share Paw N Scoop with friends, family and neighbors. The more people you refer, the bigger your rewards get, all the way up to free scoops for life.",
  tiers: [
    { count: 1, reward: "$25 off" },
    { count: 3, reward: "1 free month of service" },
    { count: 5, reward: "5% off poop scooping for life" },
    { count: 7, reward: "$50 off" },
    { count: 10, reward: "An additional 5% off for life" },
    { count: 25, reward: "Free scoops for life!" },
  ] as ReferralTier[],
  /** What each referral between two milestones earns. */
  betweenReward: "$25 Visa gift card",
  qualifyDays: 60,
  between: "For every referral in between the reward levels above, you get a $25 Visa gift card.",
  rules: [
    "Your referred friend must stay a paying customer for at least 60 days for you to receive credit.",
    "Referrals must be new, first-time Paw N Scoop customers.",
    "Self-referrals (for example, signing up under a different name or address) aren't eligible.",
    "Your friend must mention your name when they sign up, or you can let us know about the referral in advance.",
  ],
  steps: [
    { title: "Share Paw N Scoop", body: "Recommend us to friends, family, neighbors or coworkers, and send them our website." },
    { title: "Your friend signs up", body: "They request a quote, become a customer and mention your name when they sign up. You can also tell us about them ahead of time." },
    { title: "Unlock your rewards", body: "Once they've been a paying customer for at least 60 days, the referral counts toward your next milestone." },
  ],
  /** Starter message for sharing. Customers can edit it, and they send it themselves. */
  shareMessage: `Hey! I wanted to recommend Paw N Scoop, a local El Paso outdoor cleaning company offering dog poop removal, artificial turf cleaning, lawn care, and yard cleanups. You can request a free quote here: ${site.url}/. If you sign up, please mention my name so they know I referred you!`,
  shareSubject: "You should try Paw N Scoop",
  /** Starter message for telling Paw N Scoop about a referral. */
  notifyMessage: "Hi Paw N Scoop! I would like to let you know about a referral.",
};

/** Our promise (About page). Guarantees as stated on pawnscoop.com. */
export const promises = [
  {
    icon: "calendar",
    title: "Reliable Service",
    body: "Timely, consistent visits on your schedule, with automatic reminders so you always know when we're coming.",
  },
  {
    icon: "badge",
    title: "100% Satisfaction Guarantee",
    body: `Not happy with a visit? ${policies.satisfaction}`,
  },
  {
    icon: "shield",
    title: "Gate Security Guarantee",
    body: policies.gate,
  },
];

export const finalCta = {
  title: "Don't wait, sign up today!",
  body: "Request a free quote online for poop scooping, turf cleaning, lawn care, yard cleanups or deodorizing.",
};

export const about = {
  /** Only facts the owner has confirmed: started with poop scooping, locally owned, "EST. 2024" (logo). No founder names or backstory until provided. */
  story: {
    title: ["Built in El Paso.", "Dedicated to better yards."],
    body: [
      "Paw N Scoop started with a job most people would rather skip: scooping dog poop. It's not glamorous, but every dog owner knows how much better a yard feels once it's done.",
      "Since then we've grown from pet waste removal into complete outdoor cleaning and yard care. Today our local crew also cleans artificial turf, mows lawns, clears weeds and debris, and treats outdoor pet odors.",
      "We know El Paso yards: gravel, dirt, grass and turf, all under the desert sun. Whether it's a family backyard or a shared dog area, we show up when we say we will and treat the property with respect.",
    ],
  },
  mission:
    "Our mission is to help El Paso homeowners and businesses maintain cleaner, fresher, and more enjoyable outdoor spaces through dependable pet waste removal, professional artificial turf cleaning, and comprehensive yard care.",
  values: [
    { icon: "clock", title: "Reliability", body: "Consistent service and clear scheduling. If we're on your calendar, we're on our way." },
    { icon: "handshake", title: "Professionalism", body: "Your property gets our respect, from the front gate to the back fence." },
    { icon: "message", title: "Communication", body: "Quick replies and straight answers, before and after every visit." },
    { icon: "search", title: "Attention to detail", body: "Corners, edges and the spot behind the shed. Thorough is the only way we clean." },
    { icon: "paw", title: "Pet-conscious service", body: "We follow the right cleaning and safety steps for yards where pets live and play." },
    { icon: "pin", title: "Local commitment", body: "El Paso is home. We're proud to care for the yards in our own community." },
  ],
  /** "Why choose us" tiles. Practical facts only; values and guarantees have their own sections. */
  reasons: [
    { icon: "users", title: "One crew, five services", body: "Pet waste, turf, lawn care, cleanups and deodorizing from one locally owned company." },
    { icon: "sprout", title: "Turf specialists too", body: "Artificial grass gets deep brushing, pet residue removal and odor treatment." },
    { icon: "calendar", title: "One-time or recurring", body: "Book a single visit or set up ongoing care." },
    { icon: "building", title: "Homes and businesses", body: "From backyards to apartment communities and HOAs." },
    { icon: "file", title: "Quotes online", body: "Request a free quote any time, day or night." },
    { icon: "bell", title: "Automatic reminders", body: "You'll get a reminder before your appointment, so you always know when we're coming." },
  ],
};

/** Animated counters on the About page. Each one is a fact the site already states elsewhere. */
export const aboutCounters = [
  { label: "Five-star Google reviews", value: stats.reviewCount },
  { label: "Services from one local crew", value: services.length },
  { label: "El Paso County communities served", value: locations.length },
  { label: "Days a week we're open", value: 7 },
];
