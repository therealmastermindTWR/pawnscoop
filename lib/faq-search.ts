/** Small client-side search over the FAQ library: case-insensitive, prefix matching, with everyday synonyms. */
import type { FaqEntry, FaqSectionData } from "@/lib/faqs";

/** Words and phrases that mean the same thing to a customer. Searching one finds the others. */
const SYNONYMS = [
  ["artificial turf", "artificial grass", "synthetic grass", "synthetic turf", "fake grass", "fake turf", "astroturf", "turf"],
  ["free first scoop", "first scoop", "free scoop"],
  ["dog poop", "dog waste", "pet waste", "pooper scooper", "poop", "scoop", "feces", "droppings"],
  ["odor", "odour", "smell", "stink", "stench"],
  ["urine", "pee", "ammonia"],
  ["how much", "price", "pricing", "priced", "cost", "rates", "fee"],
  ["bi-weekly", "biweekly", "bi weekly", "every two weeks", "every other week"],
  ["weekly", "every week"],
  ["monthly", "once a month"],
  ["one-time", "one time", "single visit"],
  ["mow", "grass cutting", "cut grass", "cut my grass"],
  ["gate", "fence"],
  ["commercial", "business"],
  ["hoa", "homeowners association"],
  ["quote", "estimate"],
  ["cancel", "reschedule", "change an appointment"],
  ["pay", "invoice", "bill"],
  ["photo", "picture", "image"],
  ["disinfect", "sanitize", "sanitizing"],
  ["junk", "bulky", "haul"],
  ["area", "location", "neighborhood", "near me"],
  ["guarantee", "satisfied", "unhappy"],
];

const STOP = new Set("a an and are at be by can do does for from get have how i if in is it me my of on or our should that the to us we what when where which who why will with you your".split(" "));

const clean = (s: string) => s.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9\s-]/g, " ").replace(/\s+/g, " ").trim();
const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const startsWord = (v: string) => new RegExp(`(?:^|[^a-z0-9])${escape(v)}`);

/** Splits a query into terms. Each term lists every spelling that satisfies it. */
export function parseQuery(query: string): string[][] {
  let rest = ` ${clean(query)} `;
  const terms: string[][] = [];
  for (const group of SYNONYMS) {
    for (const phrase of group.filter((v) => v.includes(" "))) {
      if (rest.includes(` ${phrase} `)) {
        terms.push(group);
        rest = rest.replace(` ${phrase} `, " ");
        break;
      }
    }
  }
  const words = rest.split(" ").filter(Boolean);
  const meaningful = words.filter((w) => !STOP.has(w));
  for (const w of meaningful.length || terms.length ? meaningful : words) {
    const stem = w.length > 3 && /[^s]s$/.test(w) ? w.slice(0, -1) : w;
    terms.push(SYNONYMS.find((g) => g.includes(w) || g.includes(stem)) ?? [stem]);
  }
  return terms;
}

type Indexed = { q: string; a: string; k: string; c: string };
const index = new WeakMap<FaqEntry, Indexed>();
const indexOf = (f: FaqEntry, category: string): Indexed => {
  let hit = index.get(f);
  if (!hit) index.set(f, (hit = { q: clean(f.q), a: clean(f.a), k: clean((f.keywords ?? []).join(" ")), c: clean(category) }));
  return hit;
};

export type FaqResults = { sections: FaqSectionData[]; total: number; /** False when only part of the query matched. */ exact: boolean; topId?: string };

/** Matching FAQs grouped by category, best category and best question first. */
export function searchFaqs(sections: FaqSectionData[], query: string): FaqResults {
  const terms = parseQuery(query).map((t) => t.map(startsWord));
  if (!terms.length) return { sections, total: sections.reduce((n, s) => n + s.items.length, 0), exact: true };

  const scored = sections.flatMap((s) =>
    s.items.map((f) => {
      const t = indexOf(f, s.title);
      let score = 0;
      let matched = 0;
      for (const variants of terms) {
        const inQ = variants.some((r) => r.test(t.q));
        const inK = variants.some((r) => r.test(t.k));
        const inC = variants.some((r) => r.test(t.c));
        const inA = variants.some((r) => r.test(t.a));
        if (inQ || inK || inC || inA) matched++;
        score += (inQ ? 6 : 0) + (inK ? 4 : 0) + (inC ? 2 : 0) + (inA ? 1 : 0);
      }
      return { id: s.id, f, score, matched };
    }),
  );
  let hits = scored.filter((h) => h.matched === terms.length);
  const exact = hits.length > 0;
  if (!exact && terms.length > 1) {
    const best = Math.max(...scored.map((h) => h.matched));
    if (best * 2 >= terms.length) hits = scored.filter((h) => h.matched === best);
  }
  hits.sort((a, b) => b.score - a.score);
  const order = [...new Set(hits.map((h) => h.id))];
  return {
    sections: order.map((id) => ({ ...sections.find((s) => s.id === id)!, items: hits.filter((h) => h.id === id).map((h) => h.f) })),
    total: hits.length,
    exact,
    topId: hits[0]?.f.id,
  };
}

/** Matches the query's words in visible text, for highlighting. Null when there's nothing to highlight. */
export function highlightPattern(query: string): RegExp | null {
  const variants = parseQuery(query).flat().filter((v) => v.length > 1).sort((a, b) => b.length - a.length);
  return variants.length ? new RegExp(`\\b(${variants.map(escape).join("|")})[a-z]*`, "gi") : null;
}
