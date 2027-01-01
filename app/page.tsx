import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { Hero } from "@/components/home/Hero";
import { Marquee } from "@/components/home/Marquee";
import { ReviewsSection } from "@/components/home/ReviewsSection";
import { ServiceOptions } from "@/components/home/ServiceOptions";
import { TrustBar } from "@/components/home/TrustBar";
import { JsonLd } from "@/components/ui/JsonLd";
import { site } from "@/lib/content";
import { homeFaqs, homeSeo } from "@/lib/home";
import { serviceAreas } from "@/lib/service-areas";

// Page-level openGraph/twitter objects replace the layout's, so every field is set here.
export const metadata: Metadata = {
  title: { absolute: homeSeo.title },
  description: homeSeo.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
    url: "/",
    title: homeSeo.title,
    description: homeSeo.description,
    images: [homeSeo.ogImage],
  },
  twitter: { card: "summary_large_image", title: homeSeo.title, description: homeSeo.description, images: [homeSeo.ogImage] },
};

// Below-the-fold sections are code-split into their own chunks (still server-rendered for SEO).
const Services = dynamic(() => import("@/components/home/Services").then((m) => m.Services));
const WhyChooseUs = dynamic(() => import("@/components/home/WhyChooseUs").then((m) => m.WhyChooseUs));
const BeforeAfter = dynamic(() => import("@/components/home/BeforeAfter").then((m) => m.BeforeAfter));
const HowItWorks = dynamic(() => import("@/components/home/HowItWorks").then((m) => m.HowItWorks));
const ResidentialCommercial = dynamic(() => import("@/components/home/ResidentialCommercial").then((m) => m.ResidentialCommercial));
const Locations = dynamic(() => import("@/components/home/Locations").then((m) => m.Locations));
const FaqSection = dynamic(() => import("@/components/home/FaqSection").then((m) => m.FaqSection));
const FinalCta = dynamic(() => import("@/components/home/FinalCta").then((m) => m.FinalCta));

// Only what the map and links need goes to the browser.
const areas = serviceAreas.map(({ slug, city, lat, lng, label, place }) => ({ slug, city, lat, lng, label, place }));

// The LocalBusiness entity (with the slogan) is defined once in app/layout.tsx and referenced here.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: `${site.url}/`,
      name: site.name,
      publisher: { "@id": `${site.url}/#business` },
      inLanguage: "en-US",
    },
    {
      "@type": "WebPage",
      "@id": `${site.url}/#webpage`,
      url: `${site.url}/`,
      name: homeSeo.title,
      description: homeSeo.description,
      isPartOf: { "@id": `${site.url}/#website` },
      about: { "@id": `${site.url}/#business` },
      primaryImageOfPage: `${site.url}${homeSeo.ogImage.url}`,
    },
    {
      "@type": "FAQPage",
      "@id": `${site.url}/#faq`,
      mainEntity: homeFaqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <Hero />
      <TrustBar />
      <Marquee />
      <Services />
      <BeforeAfter showAll sub="Drag each slider to compare before and after." />
      <WhyChooseUs />
      <HowItWorks>
        <ServiceOptions />
      </HowItWorks>
      <ResidentialCommercial />
      <ReviewsSection />
      <Locations areas={areas} />
      <FaqSection items={homeFaqs} sub="Straight answers about turf cleaning, poop scooping, scheduling, pricing and service areas." />
      <FinalCta title="Ready for a pawsome yard?" body="Tell us what your yard needs and get a free quote for poop scooping, turf cleaning, lawn care, yard cleanups or deodorizing." />
    </>
  );
}
