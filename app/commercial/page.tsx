import type { Metadata } from "next";
import { ServiceLanding } from "@/components/service-page/ServiceLanding";
import { JsonLd } from "@/components/ui/JsonLd";
import { serviceJsonLd, serviceMetadata } from "@/lib/service-pages";
import { commercialPage } from "@/lib/service-pages/commercial";

/** /commercial: rendered by the master service-page template (config in lib/service-pages/commercial.ts). */
export const metadata: Metadata = serviceMetadata(commercialPage);

export default function CommercialPage() {
  return (
    <>
      <JsonLd data={serviceJsonLd(commercialPage)} />
      <ServiceLanding config={commercialPage} />
    </>
  );
}
