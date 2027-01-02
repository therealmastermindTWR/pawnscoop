import type { Metadata } from "next";
import { FaqBrowser } from "@/components/faq/FaqBrowser";
import { FaqProvider } from "@/components/faq/FaqProvider";
import { FaqSearch } from "@/components/faq/FaqSearch";
import { FlyBy } from "@/components/home/FlyBy";
import { FinalCtaSection } from "@/components/service-page/sections";
import { ServiceHero } from "@/components/service-page/ServiceHero";
import { JsonLd } from "@/components/ui/JsonLd";
import { promo, site, stats } from "@/lib/content";
import { faqSections } from "@/lib/faqs";
import { serviceMetadata } from "@/lib/service-pages";
import type { ServicePageConfig } from "@/lib/service-pages/types";

/** /faq: service-page hero and closing CTA around the searchable FAQ library (questions live in lib/faqs.ts). */
const config: ServicePageConfig = {
  slug: "faq",
  path: "/faq",
  breadcrumbParents: [],
  name: "FAQ",
  seo: {
    title: "Pet Waste Removal & Turf Cleaning FAQs | El Paso | Paw N Scoop",
    absoluteTitle: true,
    description: "Get answers about pet waste removal, artificial turf cleaning, lawn care, yard cleanups, pricing and scheduling in El Paso, TX.",
    ogImage: {
      src: "/images/og/faq-el-paso.jpg",
      width: 1200,
      height: 630,
      alt: "Paw N Scoop FAQs: answers about pet waste removal, turf cleaning and yard care in El Paso, TX",
    },
  },
  hero: {
    eyebrow: "All the scoop, none of the poop",
    slogan: true,
    animateHeadline: true,
    compact: true,
    h1: "Frequently Asked Questions About Our El Paso Yard Care Services",
    description: "Straight answers about pet waste removal, artificial turf cleaning, lawn care, yard cleanups, deodorizing, pricing and scheduling.",
    primaryCta: { kind: "booking", label: "Get My Free Quote" },
    secondaryCta: { kind: "phone", label: `Call ${site.phone}` },
    mascot: { pose: "sniffing", title: "Paw N Scoop's royal schnauzer mascot, ready to answer questions" },
  },
  finalCta: {
    heading: "Still Have Questions? Let's Talk About Your Yard.",
    body: "Tell us what your yard needs and we'll help you choose the right service.",
    cta: { kind: "booking", label: "Get My Free Quote" },
    secondaryCta: { kind: "phone", label: `Call or Text: ${site.phone}` },
    tertiaryCta: { kind: "link", href: "/contact", label: "Contact Paw N Scoop" },
    slogan: true,
    note: promo.eligibility,
    mascot: "waving",
  },
  schema: { serviceType: "FAQ" },
};

export const metadata: Metadata = serviceMetadata(config);

const url = `${site.url}/faq`;
// The site's only FAQPage markup. It's built from the same entries the page shows, so the two always match.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      "@id": `${url}#webpage`,
      url,
      name: config.seo.title,
      description: config.seo.description,
      inLanguage: "en-US",
      about: { "@id": `${site.url}/#business` },
      breadcrumb: { "@id": `${url}#breadcrumb` },
      mainEntity: faqSections.flatMap((s) => s.items).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: "FAQ", item: url },
      ],
    },
  ],
};

export default function FaqPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <FaqProvider sections={faqSections}>
        <ServiceHero config={config} rating={{ value: stats.rating, count: stats.reviewCount, url: site.googleProfileUrl }}>
          <FaqSearch />
        </ServiceHero>
        <FaqBrowser />
      </FaqProvider>
      <FlyBy />
      <FinalCtaSection data={config.finalCta} />
    </>
  );
}
