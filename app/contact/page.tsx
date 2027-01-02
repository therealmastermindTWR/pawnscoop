import type { Metadata } from "next";
import { ContactOptions, PhotoEstimate } from "@/components/contact/sections";
import { FaqSection } from "@/components/home/FaqSection";
import { ResidentialCommercial } from "@/components/home/ResidentialCommercial";
import { TrustBar } from "@/components/home/TrustBar";
import { AreasSection } from "@/components/service-page/sections";
import { ServiceHero } from "@/components/service-page/ServiceHero";
import { JsonLd } from "@/components/ui/JsonLd";
import { site, stats } from "@/lib/content";
import { pickFaqs } from "@/lib/faqs";
import { serviceMetadata } from "@/lib/service-pages";
import type { ServicePageConfig } from "@/lib/service-pages/types";

/**
 * /contact: service-page hero around every way to reach the company (details come from `site` in lib/content.ts).
 * The street address isn't shown here because nobody has confirmed that customers can visit it.
 */
const config: ServicePageConfig = {
  slug: "contact",
  path: "/contact",
  breadcrumbParents: [],
  name: "Contact",
  seo: {
    title: "Contact Paw N Scoop | Free Yard Care & Turf Cleaning Quotes in El Paso",
    absoluteTitle: true,
    description: `Contact Paw N Scoop for free quotes on pet waste removal, artificial turf cleaning, lawn care and yard cleanups in El Paso, TX. Call or text ${site.phone}.`,
    ogImage: {
      src: "/images/og/contact-paw-n-scoop-el-paso.jpg",
      width: 1200,
      height: 630,
      alt: "Contact Paw N Scoop for a free yard care or turf cleaning quote in El Paso, TX",
    },
  },
  hero: {
    eyebrow: "Let's talk (dog) business",
    slogan: true,
    animateHeadline: true,
    compact: true,
    h1: "Contact Paw N Scoop\u00a0– Outdoor Cleaning & Yard Care in El Paso, TX",
    description: "Need professional pet waste removal, artificial turf cleaning, lawn care, or a complete yard cleanup? Our local El Paso team is ready to help.",
    primaryCta: { kind: "booking", label: "Get My Free Quote" },
    secondaryCta: { kind: "phone", label: "Call Us" },
    tertiaryCta: { kind: "sms", label: "Text Us" },
    showRating: true,
    mascot: { pose: "waving", title: "Paw N Scoop's royal schnauzer mascot waving hello" },
  },
  areas: {
    heading: "We Come to You, All Over El Paso County",
    intro: "Tap your community for local details. Not on the list? Ask us, and we'll let you know if we can get there.",
    linkLabel: (city) => city,
  },
  schema: { serviceType: "Contact" },
};

export const metadata: Metadata = serviceMetadata(config);

// Shared answers can link to /contact; that link is dropped here.
const faqs = pickFaqs("request-quote", "photo-estimate", "combine-services", "turf-standalone", "commercial-available", "service-areas", "customer-portal").map((f) => {
  const links = f.links?.filter((l) => l.href !== "/contact");
  return { ...f, links: links?.length ? links : undefined };
});

const url = `${site.url}/contact`;
// Points at the one LocalBusiness entity (phone, email, hours, areas, slogan) defined in app/layout.tsx.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "@id": `${url}#webpage`,
      url,
      name: config.seo.title,
      description: config.seo.description,
      inLanguage: "en-US",
      isPartOf: { "@id": `${site.url}/#website` },
      about: { "@id": `${site.url}/#business` },
      mainEntity: { "@id": `${site.url}/#business` },
      breadcrumb: { "@id": `${url}#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: "Contact", item: url },
      ],
    },
  ],
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <ServiceHero config={config} rating={{ value: stats.rating, count: stats.reviewCount, url: site.googleProfileUrl }} />
      <ContactOptions />
      <PhotoEstimate />
      <ResidentialCommercial sub="Ask about a single backyard or a whole community. Every commercial property gets its own custom quote." />
      <TrustBar />
      <AreasSection data={config.areas} />
      <FaqSection items={faqs} id="contact-faq-title" title={["Before you", "reach out."]} sub="Quick answers about quotes, photos, service areas and managing your account." />
    </>
  );
}
