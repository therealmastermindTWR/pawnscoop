/**
 * El Paso County geometry for the service-area map, already projected to SVG units so the page
 * ships no map library and makes no map requests.
 * Source: U.S. Census Bureau TIGERweb (county boundary GEOID 48141; I-10), simplified to ~200 m.
 */
const WEST = -106.66;
const EAST = -106.07;
const NORTH = 32.02;
const KX = 100 / (EAST - WEST);
const KY = KX / Math.cos((31.7 * Math.PI) / 180); // keeps east-west and north-south distances to scale

export const MAP = { width: 100, height: 118 };

/** Latitude/longitude → position in map units. */
export const project = (lat: number, lng: number) => ({ x: (lng - WEST) * KX, y: (NORTH - lat) * KY });

export const COUNTY = "M2.4 24.6L5.2 27.2L4.1 30.6L7.7 34.6L9.9 35L9.3 38.3L9.7 38.8L12 39.3L14 41.8L15.8 41.2L19.1 42.4L22.5 45.8L22.3 47.5L24.8 49.7L25.4 51.5L28.6 53.9L31.6 53.7L32.7 51.9L35.2 50.9L38.1 52.8L41.5 53.6L47.5 57.6L48.8 61.3L52.7 64.5L55.2 71.1L60.4 79.2L60.6 81.7L62.9 86.1L64.3 91.2L70.1 95.3L71.7 100.9L73.8 103.6L74.8 107.7L77.1 110.6L82.2 112.5L85.2 116L89.4 118.5L93.6 119L98.4 123.9L110.9 125L112.3 126.1L119.6 118.8L118.9 118.8L118.8 107.9L113 107.9L112.2 3.5L7 3.9L6.9 5L4.9 6L3.5 7.9L5.1 9.7L6.8 9.6L6.9 11L6.1 11.7L5.9 13L7.7 12.7L7.7 13.6L6.2 14.8L6.4 17L5.1 18.6L5.3 19.2L6.1 18.9L8 19.8L3.4 22.8L2.4 24.6Z";
/** The county line follows the Rio Grande (the U.S.-Mexico border) from downtown El Paso southeast. */
export const RIO_GRANDE = "M22.5 45.8L22.3 47.5L24.8 49.7L25.4 51.5L28.6 53.9L31.6 53.7L32.7 51.9L35.2 50.9L38.1 52.8L41.5 53.6L47.5 57.6L48.8 61.3L52.7 64.5L55.2 71.1L60.4 79.2L60.6 81.7L62.9 86.1L64.3 91.2L70.1 95.3L71.7 100.9L73.8 103.6L74.8 107.7L77.1 110.6L82.2 112.5L85.2 116L89.4 118.5L93.6 119L98.4 123.9L110.9 125L112.3 126.1L119.6 118.8L118.9 118.8";
export const I10 = "M13.1 3.8L13.1 26.5L14.8 34.5L15.7 37.1L19.4 41.6L23.3 42.5L24.2 48L26.5 51.6L27.8 51.9L33.4 48.2L40.1 48.3L43.8 47.4L56.6 55.6L70.4 70.4L91.5 102.3L101.4 108.9L108.2 116.2L116.6 121.8";
