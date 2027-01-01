import type { Metadata } from "next";
import { locations, serviceHref, site, type ServiceSlug } from "@/lib/content";
import { artificialTurfCleaningPage } from "./artificial-turf-cleaning";
import { disinfectingDeodorizingPage } from "./disinfecting-deodorizing";
import { lawnCarePage } from "./lawn-care";
import { poopScoopingPage } from "./poop-scooping";
import { yardCleanupPage } from "./yard-cleanup";
import type { Faq, Plan, ServicePageConfig } from "./types";

export type { ServicePageConfig } from "./types";

/**
 * Services that use the master service-page template. Services not listed here keep the
 * original ServicePageTemplate until their config is written.
 */
export const servicePages: Partial<Record<ServiceSlug, ServicePageConfig>> = {
  "poop-scooping": poopScoopingPage,
  "artificial-turf-cleaning": artificialTurfCleaningPage,
  "lawn-care": lawnCarePage,
  "yard-cleanup": yardCleanupPage,
  "disinfecting-deodorizing": disinfectingDeodorizingPage,
};

/** The page's URL path. */
export const pagePath = (c: ServicePageConfig) => c.path ?? serviceHref(c.slug as ServiceSlug);
const crumbParents = (c: ServicePageConfig) => c.breadcrumbParents ?? [{ name: "Services", href: "/services" }];

/** FAQs that are approved for the page (and its FAQPage schema). */
export const publishedFaqs = (c: ServicePageConfig): Faq[] => (c.faqs?.items ?? []).filter((f) => f.status !== "needs-confirmation");

export function serviceMetadata(c: ServicePageConfig): Metadata {
  const path = pagePath(c);
  const socialTitle = c.seo.absoluteTitle ? c.seo.title : `${c.seo.title} | ${site.name}`;
  const image = { url: c.seo.ogImage.src, width: c.seo.ogImage.width, height: c.seo.ogImage.height, alt: c.seo.ogImage.alt };
  // A page-level openGraph/twitter object replaces the layout's, so every field is set here
  // (siteName, locale, type and images would otherwise be lost).
  return {
    title: c.seo.absoluteTitle ? { absolute: c.seo.title } : c.seo.title,
    description: c.seo.description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_US",
      url: path,
      title: socialTitle,
      description: c.seo.description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title: socialTitle, description: c.seo.description, images: [image] },
  };
}

const offer = (p: Plan) => {
  const base = { "@type": "Offer", name: p.name, description: p.summary, priceCurrency: "USD", availability: "https://schema.org/InStock" };
  return p.priceSpec.type === "unit"
    ? {
        ...base,
        price: p.priceSpec.price,
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: p.priceSpec.price,
          priceCurrency: "USD",
          unitText: p.priceSpec.unit === "week" ? "per week" : "per visit",
        },
      }
    : { ...base, priceSpecification: { "@type": "PriceSpecification", minPrice: p.priceSpec.minPrice, priceCurrency: "USD" } };
};

/**
 * Service + BreadcrumbList (+ FAQPage when FAQs are published). The Service points at the
 * site-wide LocalBusiness (`/#business`, defined in app/layout.tsx) instead of redefining it.
 * No aggregateRating: self-serving review markup isn't eligible and the count changes over time.
 */
export function serviceJsonLd(c: ServicePageConfig): Record<string, unknown>[] {
  const url = `${site.url}${pagePath(c)}`;
  const faqs = publishedFaqs(c);
  const plans = c.pricing?.groups.flatMap((g) => g.plans) ?? [];
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${url}#service`,
      name: c.name,
      ...(c.schema.alternateNames?.length && { alternateName: c.schema.alternateNames }),
      serviceType: c.schema.serviceType,
      description: c.seo.description,
      url,
      ...(c.hero.image && { image: `${site.url}${c.hero.image.src}` }),
      provider: { "@id": `${site.url}/#business` },
      ...(c.schema.businessAudience && { audience: { "@type": "BusinessAudience", audienceType: c.schema.businessAudience } }),
      areaServed: [
        { "@type": "AdministrativeArea", name: "El Paso County, TX" },
        ...locations.map((l) => ({ "@type": "Place", name: `${l.city}, ${l.region}` })),
      ],
      ...(plans.length && {
        hasOfferCatalog: { "@type": "OfferCatalog", name: `${c.name} plans`, itemListElement: plans.map(offer) },
      }),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        ...crumbParents(c).map((p, i) => ({ "@type": "ListItem", position: i + 2, name: p.name, item: `${site.url}${p.href}` })),
        { "@type": "ListItem", position: crumbParents(c).length + 2, name: c.name, item: url },
      ],
    },
    ...(faqs.length
      ? [
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          },
        ]
      : []),
  ];
}
