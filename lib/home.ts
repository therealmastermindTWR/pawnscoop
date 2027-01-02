/** Homepage-only copy: search metadata and which FAQs to show (written in lib/faqs.ts). Shared facts (services, promo, stats) live in lib/content.ts. */
import { pickFaqs } from "@/lib/faqs";

export const homeSeo = {
  title: "Pet Waste Removal & Turf Cleaning El Paso, TX | Paw N Scoop",
  description:
    "Professional pet waste removal, artificial turf cleaning, lawn care, yard cleanups and deodorizing in El Paso, TX. Request your free quote today.",
  ogImage: {
    url: "/images/og/paw-n-scoop-el-paso.jpg",
    width: 1200,
    height: 630,
    alt: "Paw N Scoop: Pawsome Yards N Splendid Scoops. Pet waste removal, turf cleaning and yard care in El Paso, TX",
  },
};

export const homeFaqs = pickFaqs(
  "turf-included",
  "turf-urine-odor",
  "turf-standalone",
  "turf-frequency",
  "scoop-cost",
  "free-scoop",
  "combine-services",
  "one-time-recurring",
  "commercial-available",
  "service-areas",
  "request-quote",
);
