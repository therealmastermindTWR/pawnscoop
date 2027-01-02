"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { useLenis } from "@/components/providers/SmoothScroll";
import { searchFaqs, type FaqResults } from "@/lib/faq-search";
import type { FaqSectionData } from "@/lib/faqs";

type Ctx = {
  query: string;
  setQuery: (q: string) => void;
  searching: boolean;
  results: FaqResults;
  sections: FaqSectionData[];
  isOpen: (id: string) => boolean;
  toggle: (id: string) => void;
  openOnly: (id: string) => void;
  /** Smooth-scrolls so the element sits `offset` px below the top of the screen. */
  scrollTo: (el: Element, offset: number) => void;
};

const FaqContext = createContext<Ctx | null>(null);

export const useFaq = () => {
  const ctx = useContext(FaqContext);
  if (!ctx) throw new Error("useFaq must be used inside <FaqProvider>");
  return ctx;
};

/** Shares the search between the hero's search bar and the question list below it. */
export function FaqProvider({ sections, children }: { sections: FaqSectionData[]; children: ReactNode }) {
  const [query, setQueryState] = useState("");
  const [open, setOpen] = useState<ReadonlySet<string>>(new Set());
  const lenis = useLenis();

  const searching = query.trim().length > 1;
  const results = useMemo(() => searchFaqs(sections, searching ? query : ""), [sections, query, searching]);

  const setQuery = useCallback(
    (q: string) => {
      setQueryState(q);
      // The best match opens by itself, so most searches are answered without another tap.
      const top = q.trim().length > 1 ? searchFaqs(sections, q).topId : undefined;
      setOpen(new Set(top ? [top] : []));
    },
    [sections],
  );

  const toggle = useCallback((id: string) => {
    setOpen((prev) => {
      const next = new Set(prev);
      if (!next.delete(id)) next.add(id);
      return next;
    });
  }, []);

  const openOnly = useCallback((id: string) => setOpen(new Set([id])), []);

  const scrollTo = useCallback(
    (el: Element, offset: number) => {
      const y = Math.max(0, el.getBoundingClientRect().top + window.scrollY - offset);
      if (lenis) lenis.scrollTo(y, { duration: 0.9 });
      else window.scrollTo(0, y);
    },
    [lenis],
  );

  return (
    <FaqContext.Provider value={{ query, setQuery, searching, results, sections, isOpen: (id) => open.has(id), toggle, openOnly, scrollTo }}>
      {children}
    </FaqContext.Provider>
  );
}
