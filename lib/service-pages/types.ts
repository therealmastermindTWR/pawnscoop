/**
 * Master service-page template: typed configuration.
 *
 * One config file per service (see ./poop-scooping.ts). Every section except `seo`, `hero` and
 * `schema` is optional: leave a section out and it isn't rendered. Nothing is shared between
 * services by default, so pricing, promotions, guarantees and FAQs stay specific to each service.
 *
 * Content rule: only publish facts the owner has confirmed. Anything waiting on the owner goes
 * in with `status: "needs-confirmation"` (FAQs) or into `openQuestions`. Those are never rendered.
 */
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import type { MascotPose } from "@/components/mascot/Mascot";
import type { ServiceSlug, TransformationCategory } from "@/lib/content";

export type Img = { src: string; alt: string; width: number; height: number };

/** A call to action. "booking" opens the Jobber request form, "phone" dials site.phone, "sms" opens a text to it. */
export type Cta = { label: string } & ({ kind: "booking" } | { kind: "phone" } | { kind: "sms" } | { kind: "link"; href: string });

/** Machine-readable price for Service → Offer structured data. Mirrors the visible price exactly. */
export type PriceSpec =
  | { type: "unit"; price: number; unit: "week" | "visit" } // "$25/week", "$42/visit"
  | { type: "from"; minPrice: number }; // "Starting at $55"

export type Plan = {
  name: string;
  /** Visible price, exactly as on the Jobber request form. */
  price: string;
  /** Short cadence label, e.g. "Every week" or "One visit". */
  cadence: string;
  summary: string;
  /** Shows the service's promo badge on this plan. */
  promoEligible?: boolean;
  /** Visually emphasizes one plan. Use for a real, owner-confirmed reason only. */
  highlight?: string;
  priceSpec: PriceSpec;
};

export type PlanGroup = { id: string; label: string; description: string; plans: Plan[] };

export type Faq = {
  q: string;
  a: string;
  /** Optional internal links shown under the answer. */
  links?: { href: string; label: string }[];
  /** "needs-confirmation" FAQs are kept for the owner's review and never rendered or put in schema. */
  status?: "published" | "needs-confirmation";
};

export type ServicePageConfig = {
  /** A residential service slug, or "commercial" for the /commercial page. */
  slug: ServiceSlug | "commercial" | "services" | "locations" | "faq" | "about" | "contact" | "refer";
  /** URL path. Defaults to /services/<slug>. */
  path?: string;
  /** Breadcrumb parents between Home and this page. Defaults to [Services]. */
  breadcrumbParents?: { name: string; href: string }[];
  /** Short name for breadcrumbs and structured data, e.g. "Dog Poop Removal". */
  name: string;

  seo: {
    title: string; // the layout template appends " | Paw N Scoop" (use `absolute` to opt out)
    absoluteTitle?: boolean;
    description: string;
    ogImage: Img;
  };

  hero: {
    eyebrow: string;
    h1: string;
    description: string;
    primaryCta: Cta;
    secondaryCta?: Cta;
    /** Sits beside secondaryCta; the two share one row on phones (e.g. Call + Text). */
    tertiaryCta?: Cta;
    /** Promotion shown beside the CTAs. Keep `terms` exact. */
    promo?: { title: string; terms: string };
    /** Shows the Google rating + review count (live data when configured, else lib/content stats). */
    showRating?: boolean;
    /** Short trust statement under the CTAs, e.g. "Locally owned and operated in El Paso". */
    trustNote?: string;
    /** Shows the official slogan above the H1. */
    slogan?: boolean;
    /** Reveals the H1 word by word (CSS only). */
    animateHeadline?: boolean;
    /** Shorter hero (less padding, smaller H1 and mascot) for pages where the next section matters most. */
    compact?: boolean;
    image?: Img;
    /** "portrait" (4:5, default) or "landscape" (4:3) frame for the hero photo. */
    imageShape?: "portrait" | "landscape";
    /** Small gold label on the hero photo, e.g. "The Paw N Scoop crew". */
    imageLabel?: string;
    /** Shows the crowned schnauzer mascot beside the hero photo. */
    mascot?: { pose: MascotPose; title: string };
    /** Custom illustration instead of the mascot. On phones it sits right under the buttons. */
    art?: ReactNode;
  };

  overview?: {
    heading: string;
    paragraphs: string[];
    /** Yard surfaces / use cases. Only list what the company actually services. */
    highlights?: { heading: string; items: { title: string; body: string }[] };
  };

  /** Problem/symptom checklist ("Signs you need this service"). */
  signs?: {
    heading: string;
    intro?: string;
    /** Section eyebrow. Defaults to "Is it time?". */
    eyebrow?: string;
    /** Big 01/02/03 numbers on the cards. Defaults to true. */
    numbered?: boolean;
    items: { icon: LucideIcon; title: string; body: string }[];
    cta?: { text: string; cta: Cta };
  };

  /** For quote-based services (no fixed prices). Use `pricing` instead when prices are published. */
  quote?: {
    heading: string;
    intro: string;
    factorsHeading: string;
    factors: string[];
    options: { title: string; cadence: string; body: string }[];
    photoTip?: { title: string; body: string; cta: Cta };
    /** "What to include in your request" list (the booking form is external, so this guides the lead). */
    checklist?: { title: string; items: string[] };
    footnote?: string;
  };

  pricing?: {
    heading: string;
    intro?: string;
    groups: PlanGroup[];
    /** Badge text on promo-eligible plans, e.g. "First scoop free". */
    promoBadge?: string;
    /** Fine print under the cards (promotion terms, what's quoted separately). */
    footnote?: string;
  };

  inclusions?: {
    heading: string;
    intro?: string;
    /** Section eyebrow. Defaults to "What's included". */
    eyebrow?: string;
    /** `href` turns a card into a link (e.g. to that service's page). */
    items: { icon: LucideIcon; title: string; body: string; href?: string }[];
    guarantee?: { title: string; body: string };
  };

  advantages?: {
    heading: string;
    intro?: string;
    items: { icon: LucideIcon; title: string; body: string }[];
  };

  process?: { heading: string; intro?: string; steps: { title: string; body: string }[] };

  gallery?: {
    heading: string;
    intro?: string;
    /** One category, or several to show a mixed portfolio. */
    category: TransformationCategory | TransformationCategory[];
    /** "stack" (default): one column beside the heading. "grid": heading on top, photos in a row, ordered by `category`. */
    layout?: "stack" | "grid";
    /** Optional caption per transformation title. Only verified details (work done, location). */
    captions?: Record<string, string>;
    /**
     * Service photos (no before/after), e.g. for odor treatments that can't be shown visually.
     * Shown instead of transformations when the category has none.
     */
    photos?: (Img & { caption: string })[];
    /** Small print under service photos, e.g. "Photos show our service, not odor results." */
    photoNote?: string;
    /** "See this service" link under each transformation of a category (used on the services hub). */
    categoryLinks?: Partial<Record<TransformationCategory, { href: string; label: string }>>;
  };

  reviews?: {
    heading: string;
    intro?: string;
    /** Clarifies that the rating/count cover the whole business, not just this service. */
    countNote?: string;
    /** Live Google reviews are shown only if their text mentions one of these (case-insensitive). */
    keywords: string[];
    /** Fallback when live reviews aren't available: indexes into lib/content reviewHighlights. */
    fallbackHighlights?: string[];
  };

  areas?: {
    heading: string;
    intro: string;
    /** Descriptive anchor text for each /locations#<slug> link. */
    linkLabel: (city: string) => string;
  };

  faqs?: { heading: string; intro?: string; items: Faq[] };

  related?: {
    heading: string;
    intro?: string;
    items: { href: string; title: string; body: string; icon: LucideIcon }[];
  };

  finalCta?: {
    heading: string;
    body: string;
    cta: Cta;
    secondaryCta?: Cta;
    /** Third, text-link style action. */
    tertiaryCta?: Cta & { kind: "link" };
    note?: string;
    /** Shows the official slogan above the heading. */
    slogan?: boolean;
    /** Mascot shown when the page has no hero photo to repeat here. */
    mascot?: MascotPose;
  };

  schema: {
    serviceType: string;
    /** schema.org audience, e.g. "Apartment communities, HOAs and businesses" (BusinessAudience). */
    businessAudience?: string;
    /** Alternate names customers search for (Service.alternateName). */
    alternateNames?: string[];
  };

  /** Owner questions blocking content. Never rendered; listed for review. */
  openQuestions?: string[];
};
