/**
 * Service-area details for /locations. The list of communities itself lives in lib/content.ts
 * (`locations`, shared with the header, footer, homepage and structured data).
 *
 * Coordinates: GeoNames (towns) and area centers for the three El Paso sides.
 * Neighborhoods: only ones confirmed by public sources to be in that part of El Paso.
 * Photos are local landmarks from Wikimedia Commons, NOT Paw N Scoop jobs. Their licenses require the
 * credits shown under the cards: keep `credit` accurate when swapping a photo.
 */
import { locations, serviceHref, type ServiceSlug } from "@/lib/content";
import { locationPages } from "@/lib/location-pages";

export type AreaSlug =
  | "west-el-paso"
  | "northeast-el-paso"
  | "east-el-paso"
  | "horizon-city"
  | "socorro"
  | "canutillo"
  | "san-elizario"
  | "clint"
  | "fabens";

type AreaDetails = {
  lat: number;
  lng: number;
  /** Side of the marker the name sits on, chosen so names never overlap. */
  label: "left" | "right" | "top";
  /** Where it is, in a few words. */
  place: string;
  description: string;
  neighborhoods?: string[];
  /** Service linked from the card (matches what the description talks about). */
  service: ServiceSlug;
  photo: {
    src: string;
    alt: string;
    /** What the photo shows, on the photo itself. */
    tag: string;
    position?: string;
    credit: { author: string; source: string; license?: { name: string; href: string } };
  };
};

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;
const BY_SA_4 = { name: "CC BY-SA 4.0", href: "https://creativecommons.org/licenses/by-sa/4.0/" };
const BY_SA_3 = { name: "CC BY-SA 3.0", href: "https://creativecommons.org/licenses/by-sa/3.0/" };
const CC0 = { name: "CC0", href: "https://creativecommons.org/publicdomain/zero/1.0/" };

const details: Record<AreaSlug, AreaDetails> = {
  "west-el-paso": {
    lat: 31.838, lng: -106.545, label: "right",
    place: "West of the Franklin Mountains",
    description:
      "Between the Franklin Mountains and the Rio Grande, West Side yards run from hillside lots to greener properties in the Upper Valley. We clean and deodorize backyard turf, keep lawns trimmed and stay on top of dog waste.",
    neighborhoods: ["Upper Valley", "Kern Place", "Mission Hills"],
    service: "artificial-turf-cleaning",
    photo: {
      src: "/images/areas/west-el-paso.webp",
      alt: "Gazebo and shaded lawn at Madeline Park in Kern Place, West El Paso",
      tag: "Madeline Park, Kern Place",
      position: "50% 60%",
      credit: { author: "Susan Barnum", source: commons("Madeline_Park_Kern_Place.jpg"), license: BY_SA_4 },
    },
  },
  "northeast-el-paso": {
    lat: 31.9, lng: -106.42, label: "right",
    place: "East of the Franklin Mountains",
    description:
      "On the desert side of the Franklins, wind carries dust, leaves and litter into gravel yards, and weeds follow the rain. Our yard cleanups clear it out, and recurring scooping keeps the space usable for your dogs.",
    neighborhoods: ["Mountain View", "Castner Heights"],
    service: "yard-cleanup",
    photo: {
      src: "/images/areas/northeast-el-paso.webp",
      alt: "Yellow poppies in bloom below the Franklin Mountains in Northeast El Paso",
      tag: "Poppies by the Franklin Mountains",
      position: "50% 30%",
      credit: { author: "Megalibrarygirl", source: commons("Poppies_and_Franklin_Mountains_in_the_Northeast_El_Paso,_TX_March_2026_02.jpg"), license: BY_SA_4 },
    },
  },
  "east-el-paso": {
    lat: 31.768, lng: -106.315, label: "top",
    place: "East Side, along I-10",
    description:
      "Busy weeks and a backyard full of kids and dogs don't leave much time for yard work. East Side homeowners can put mowing, edging and weekly or bi-weekly poop scooping with one crew instead of two or three.",
    neighborhoods: ["Cielo Vista", "Eastwood", "Pebble Hills", "Vista Hills", "Montwood"],
    service: "lawn-care",
    photo: {
      src: "/images/areas/east-el-paso.webp",
      alt: "Highway overpasses against a blue sky near Stonehaven in East El Paso",
      tag: "Highway interchange, 79925",
      position: "50% 45%",
      credit: { author: "Roman Eugeniusz", source: commons("Stonehaven,_El_Paso,_TX_79925,_USA_-_panoramio.jpg"), license: BY_SA_3 },
    },
  },
  "horizon-city": {
    lat: 31.6926, lng: -106.2075, label: "top",
    place: "East of El Paso",
    description:
      "Out in Horizon City you shouldn't have to wait for an in-town company to make the drive. We bring scheduled pet waste removal, turf cleaning and one-time yard cleanups to the far east side of the county.",
    service: "artificial-turf-cleaning",
    photo: {
      src: "/images/areas/horizon-city.webp",
      alt: "Horizon City Town Hall building",
      tag: "Horizon City Town Hall",
      position: "50% 55%",
      credit: { author: "B575", source: commons("Horizon_City.jpg"), license: BY_SA_3 },
    },
  },
  socorro: {
    lat: 31.6546, lng: -106.3033, label: "left",
    place: "Mission Valley",
    description:
      "Socorro sits on the historic Mission Trail, southeast of the city. Dirt, gravel or grass, we pick up pet waste across the whole yard, and a one-time Platinum Rescue can reset one that's gotten ahead of you.",
    service: "poop-scooping",
    photo: {
      src: "/images/areas/socorro.webp",
      alt: "White adobe front of the historic Socorro Mission in Socorro, Texas",
      tag: "Socorro Mission",
      position: "50% 15%",
      credit: { author: "National Park Service", source: commons("The_Socorro_Mission_in_Socorro,_TX_(10e385f5-8b3c-4367-8733-730e21ae5542).JPG") },
    },
  },
  canutillo: {
    lat: 31.9115, lng: -106.6003, label: "right",
    place: "Northwest, by the New Mexico line",
    description:
      "Up the valley near the New Mexico line, Canutillo is our northwest corner. If dog runs, patios or artificial grass have started to smell in the heat, we clear the waste first and then treat the problem spots.",
    service: "disinfecting-deodorizing",
    photo: {
      src: "/images/areas/canutillo.webp",
      alt: "Rio Grande lined with green brush in El Paso's Upper Valley",
      tag: "Rio Grande, Upper Valley",
      position: "50% 30%",
      credit: { author: "Dimples915", source: commons("Rio_Grande_in_El_Paso%27s_upper_valley.jpg"), license: BY_SA_3 },
    },
  },
  "san-elizario": {
    lat: 31.5851, lng: -106.2728, label: "left",
    place: "South end of the Mission Trail",
    description:
      "Known for its historic presidio chapel and plaza, San Elizario is well outside the city, but not outside our service area. Ask about turf cleaning, a seasonal yard cleanup or regular waste removal.",
    service: "yard-cleanup",
    photo: {
      src: "/images/areas/san-elizario.webp",
      alt: "San Elizario Presidio Chapel with its bell tower",
      tag: "San Elizario Chapel",
      position: "50% 40%",
      credit: { author: "Jsweida", source: commons("San_Elizario_Mission.jpg"), license: BY_SA_3 },
    },
  },
  clint: {
    lat: 31.5923, lng: -106.2241, label: "right",
    place: "Lower Valley, south of I-10",
    description:
      "A small Lower Valley town between Socorro and Fabens. Tell us which parts of your property you want maintained and how often, and we'll quote mowing, trimming and cleanup for just those areas.",
    service: "lawn-care",
    photo: {
      src: "/images/areas/clint.webp",
      alt: "Sandy track through desert scrub with mountains in the distance in El Paso County",
      tag: "El Paso County desert",
      position: "50% 25%",
      credit: { author: "Z3lvs", source: commons("Sandy_track_through_desert_scrub_with_distant_mountains,_El_Paso_County,_Texas.jpg"), license: CC0 },
    },
  },
  fabens: {
    lat: 31.5023, lng: -106.1586, label: "left",
    place: "Southeast El Paso County",
    description:
      "Fabens is the farthest southeast we list, and every one of our services is available there. Request several at once, like a yard cleanup with recurring poop scooping, and we'll plan the visit around them.",
    service: "poop-scooping",
    photo: {
      src: "/images/areas/fabens.webp",
      alt: "Our Lady of Guadalupe Catholic Church in Fabens, Texas",
      tag: "Our Lady of Guadalupe Church",
      position: "50% 40%",
      credit: { author: "Carol M. Highsmith, Library of Congress", source: commons("Our_Lady_of_Guadaloupe_Catholic_Church_in_Fabens,_Texas_LCCN2014630979.tif") },
    },
  },
};

export type ServiceArea = AreaDetails & { slug: string; city: string };

export const serviceAreas: ServiceArea[] = locations.map((l) => ({ slug: l.slug, city: l.city, ...details[l.slug as AreaSlug] }));

/** The dedicated page once it's published, otherwise the card on /locations. */
export const areaHref = (slug: string) => (slug in locationPages ? `/locations/${slug}` : `/locations#${slug}`);
export const hasAreaPage = (slug: string) => slug in locationPages;
export const areaServiceHref = (a: ServiceArea) => serviceHref(a.service);
