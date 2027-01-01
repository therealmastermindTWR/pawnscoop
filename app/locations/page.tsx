import type { Metadata } from "next";
import { AreaServicesSection, ServiceAreasSection } from "@/components/locations/sections";
import { ServiceLanding } from "@/components/service-page/ServiceLanding";
import { JsonLd } from "@/components/ui/JsonLd";
import { site } from "@/lib/content";
import { publishedFaqs, serviceMetadata } from "@/lib/service-pages";
import { locationsHub } from "@/lib/service-pages/locations-hub";

/** /locations: rendered by the master template (config in lib/service-pages/locations-hub.ts). */
export const metadata: Metadata = serviceMetadata(locationsHub);

const url = `${site.url}/locations`;

// The LocalBusiness entity (with areaServed) is defined once in app/layout.tsx and referenced here.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: locationsHub.seo.title,
      description: locationsHub.seo.description,
      about: { "@id": `${site.url}/#business` },
      breadcrumb: { "@id": `${url}#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: locationsHub.name, item: url },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: publishedFaqs(locationsHub).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

export default function LocationsPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <ServiceLanding
        config={locationsHub}
        afterHero={
          <>
            <ServiceAreasSection />
            <AreaServicesSection />
          </>
        }
      />
    </>
  );
}
