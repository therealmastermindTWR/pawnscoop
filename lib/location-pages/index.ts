/**
 * Dedicated local landing pages: /locations/<slug>.
 *
 * None are published yet, so every /locations/<slug> URL returns a 404 and nothing is in the sitemap.
 * To publish one:
 *   1. Create lib/location-pages/<slug>.ts exporting a ServicePageConfig with
 *      slug: "locations", path: "/locations/<slug>",
 *      breadcrumbParents: [{ name: "Service Areas", href: "/locations" }].
 *   2. Only publish with real local content: job photos from that community, reviews from customers
 *      there, local yard conditions, and FAQs that differ from the other pages.
 *   3. Add it below. The route, metadata, structured data, sitemap entry and the "more about" link on
 *      its /locations card all switch on automatically.
 *   4. Point the header, footer, homepage and service-page area links at `areaHref(slug)`
 *      (lib/service-areas.ts). Keep the /locations#<slug> anchors working.
 */
import type { ServicePageConfig } from "@/lib/service-pages/types";

export const locationPages: Record<string, ServicePageConfig> = {
  // "west-el-paso": westElPasoPage,
};
