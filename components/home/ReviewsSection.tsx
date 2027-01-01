import { getGoogleReviews } from "@/lib/google-reviews";
import { site, stats, testimonials } from "@/lib/content";
import { Reviews } from "./Reviews";

/** Reviews that mention a flagship service come first. */
const priority = ["turf", "artificial grass", "waste", "poop", "scoop"];
const rank = (text: string) => {
  const i = priority.findIndex((w) => text.toLowerCase().includes(w));
  return i < 0 ? priority.length : i;
};

/** Server wrapper: fetches live Google reviews (if configured) and hands them to the client carousel. */
export async function ReviewsSection() {
  const data = await getGoogleReviews();
  return (
    <Reviews
      live={[...(data?.reviews ?? testimonials)].sort((a, b) => rank(a.text) - rank(b.text))}
      rating={data?.rating ?? stats.rating}
      count={data?.count ?? stats.reviewCount}
      googleUrl={data?.mapsUrl ?? site.googleProfileUrl}
    />
  );
}
