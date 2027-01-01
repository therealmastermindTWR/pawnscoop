import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceLanding } from "@/components/service-page/ServiceLanding";
import { JsonLd } from "@/components/ui/JsonLd";
import { locationPages } from "@/lib/location-pages";
import { serviceJsonLd, serviceMetadata } from "@/lib/service-pages";

/** Dedicated location pages. Only slugs registered in lib/location-pages exist; the rest are 404s. */
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(locationPages).map((slug) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const config = locationPages[(await params).slug];
  return config ? serviceMetadata(config) : {};
}

export default async function LocationPage({ params }: Props) {
  const config = locationPages[(await params).slug];
  if (!config) notFound();
  return (
    <>
      <JsonLd data={serviceJsonLd(config)} />
      <ServiceLanding config={config} />
    </>
  );
}
