import type { Metadata } from "next";
import { ServiceLanding } from "@/components/service-page/ServiceLanding";
import { ServiceCardsSection } from "@/components/service-page/sections";
import { JsonLd } from "@/components/ui/JsonLd";
import { site } from "@/lib/content";
import { publishedFaqs, serviceMetadata } from "@/lib/service-pages";
import { serviceCards, servicesHub } from "@/lib/service-pages/services-hub";

/** /services: the service hub, rendered by the master template (config in lib/service-pages/services-hub.ts). */
export const metadata: Metadata = serviceMetadata(servicesHub);

const url = `${site.url}/services`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${url}#webpage`,
      url,
      name: servicesHub.seo.title,
      description: servicesHub.seo.description,
      about: { "@id": `${site.url}/#business` },
      breadcrumb: { "@id": `${url}#breadcrumb` },
      mainEntity: { "@id": `${url}#services` },
    },
    {
      "@type": "ItemList",
      "@id": `${url}#services`,
      name: "Paw N Scoop services",
      numberOfItems: serviceCards.length,
      itemListElement: serviceCards.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.title, url: `${site.url}${c.href}` })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: "Services", item: url },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: publishedFaqs(servicesHub).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <ServiceLanding
        config={servicesHub}
        afterHero={
          <ServiceCardsSection
            id="services"
            eyebrow="All services"
            heading="Explore Our Professional Yard Care Services"
            intro="Six ways we keep El Paso outdoor spaces clean. Pick one, or combine several in a single quote request."
            cards={serviceCards}
          />
        }
      />
    </>
  );
}
