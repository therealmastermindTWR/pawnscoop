import { HowItWorks } from "@/components/home/HowItWorks";
import { getGoogleReviews } from "@/lib/google-reviews";
import { site, stats } from "@/lib/content";
import { publishedFaqs } from "@/lib/service-pages";
import type { ServicePageConfig } from "@/lib/service-pages/types";
import { ServiceHero } from "./ServiceHero";
import {
  AdvantagesSection,
  AreasSection,
  FaqBlock,
  FinalCtaSection,
  GallerySection,
  InclusionsSection,
  OverviewSection,
  PricingSection,
  QuoteSection,
  RelatedSection,
  ReviewsBlock,
  SignsSection,
} from "./sections";

/**
 * Master service-page template. Renders the sections a ServicePageConfig provides, in a fixed
 * conversion order: hero → overview → signs → pricing/quote → included → why us → process → results →
 * reviews → areas → FAQ → related services → final CTA.
 */
export async function ServiceLanding({ config, afterHero }: { config: ServicePageConfig; afterHero?: React.ReactNode }) {
  const google = await getGoogleReviews();
  const reviews = {
    live: google?.reviews ?? [],
    rating: google?.rating ?? stats.rating,
    count: google?.count ?? stats.reviewCount,
    url: google?.mapsUrl ?? site.googleProfileUrl,
    reviewUrl: site.googleReviewUrl,
  };
  const cta = config.hero.primaryCta;
  const faqs = publishedFaqs(config);

  return (
    <>
      <ServiceHero config={config} rating={{ value: reviews.rating, count: reviews.count, url: reviews.url }} />
      {afterHero}
      <OverviewSection data={config.overview} />
      <SignsSection data={config.signs} />
      <PricingSection data={config.pricing} cta={cta} />
      <QuoteSection data={config.quote} />
      <InclusionsSection data={config.inclusions} />
      <AdvantagesSection data={config.advantages} />
      {config.process && (
        <HowItWorks
          steps={config.process.steps}
          title={[config.process.heading]}
          sub={config.process.intro}
          textMode="inline"
          ctaLabel={cta.kind === "booking" ? cta.label : undefined}
        />
      )}
      <GallerySection data={config.gallery} cta={cta} />
      <ReviewsBlock data={config.reviews} reviews={reviews} />
      <AreasSection data={config.areas} />
      {config.faqs && <FaqBlock heading={config.faqs.heading} intro={config.faqs.intro} items={faqs} />}
      <RelatedSection data={config.related} />
      <FinalCtaSection data={config.finalCta} image={config.hero.image} />
    </>
  );
}
