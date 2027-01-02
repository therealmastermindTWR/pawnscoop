"use client";

import { AnimatePresence, motion } from "motion/react";
import { Search, X } from "lucide-react";
import { useRef } from "react";
import { useFaq } from "./FaqProvider";

const POPULAR = ["Turf cleaning", "Pet urine odor", "Pricing", "Free scoop", "Gate", "Commercial"];

/** The FAQ search bar. Filters the list below as you type; Enter jumps to the best answer, Escape clears. */
export function FaqSearch() {
  const { query, setQuery, searching, results, scrollTo } = useFaq();
  const form = useRef<HTMLFormElement>(null);
  const input = useRef<HTMLInputElement>(null);

  /** Brings the search bar to the top of the screen so the answers show right under it. */
  const dock = () => {
    const el = form.current;
    if (el && el.getBoundingClientRect().top > 150) scrollTo(el, 100);
  };
  const change = (q: string) => {
    if (!searching && q.trim().length > 1) dock();
    setQuery(q);
  };
  const clear = () => {
    setQuery("");
    input.current?.focus({ preventScroll: true });
  };

  return (
    <div className="w-full max-w-3xl" data-searching={searching || undefined}>
      <form
        ref={form}
        id="faq-search"
        role="search"
        aria-label="Search frequently asked questions"
        onSubmit={(e) => {
          e.preventDefault();
          if (!results.topId || !searching) return;
          const target = document.getElementById(`q-${results.topId}`);
          if (!target) return;
          scrollTo(target, 150);
          target.querySelector("button")?.focus({ preventScroll: true });
        }}
        className="group relative flex items-center rounded-full border-2 border-sun/60 bg-white text-ink shadow-hard transition-[border-color,box-shadow] duration-300 focus-within:border-sun focus-within:shadow-hard-lg"
      >
        <label htmlFor="faq-q" className="sr-only">
          Search questions and answers
        </label>
        <span aria-hidden className="ml-2 grid size-11 shrink-0 place-items-center rounded-full bg-sun transition-transform duration-500 ease-spring group-focus-within:-rotate-12 group-focus-within:scale-105">
          <Search className="size-5" strokeWidth={2.6} />
        </span>
        <input
          ref={input}
          id="faq-q"
          type="text"
          inputMode="search"
          enterKeyHint="search"
          autoComplete="off"
          value={query}
          onChange={(e) => change(e.target.value)}
          onKeyDown={(e) => e.key === "Escape" && query && clear()}
          placeholder="Search turf, pricing, gates…"
          aria-describedby="faq-status"
          className="h-15 min-w-0 flex-1 bg-transparent px-3 text-lg font-semibold outline-none placeholder:font-medium placeholder:text-charcoal/75"
        />
        <AnimatePresence>
          {query && (
            <motion.button
              type="button"
              onClick={clear}
              aria-label="Clear search"
              initial={{ scale: 0, rotate: -90 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 90 }}
              transition={{ type: "spring", stiffness: 420, damping: 24 }}
              className="mr-2 grid size-11 shrink-0 place-items-center rounded-full bg-ink text-sun"
            >
              <X className="size-5" aria-hidden />
            </motion.button>
          )}
        </AnimatePresence>
      </form>

      <p id="faq-status" role="status" className={searching ? "mt-3 pl-2 text-sm font-semibold text-sun" : "sr-only"}>
        {searching &&
          (results.total === 0
            ? "No matching answers yet"
            : `${results.exact ? "" : "Closest matches: "}${results.total} ${results.total === 1 ? "answer" : "answers"} for “${query.trim()}”`)}
      </p>

      {!searching && (
        <div className="mt-3.5 flex items-center gap-2">
          <span className="shrink-0 text-sm font-semibold text-white/75 max-lg:sr-only">Popular:</span>
          <ul className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 py-0.5 sm:mx-0 sm:flex-wrap sm:px-0" aria-label="Popular searches">
            {POPULAR.map((p) => (
              <li key={p}>
                <button
                  type="button"
                  onClick={() => change(p)}
                  className="rounded-full border border-sun/45 bg-sun/[0.06] px-3.5 py-2 text-sm font-bold whitespace-nowrap text-white transition-[background-color,color,transform] duration-200 hover:-translate-y-0.5 hover:bg-sun hover:text-ink"
                >
                  {p}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
