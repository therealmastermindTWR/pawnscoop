"use client";

import { motion } from "motion/react";
import { Plus } from "lucide-react";
import Link from "next/link";
import { useId, useState } from "react";
import { cn } from "@/lib/utils";

type Item = { q: string; a: string; links?: { href: string; label: string }[] };

/** Wraps the searched words in <mark>. */
function Highlight({ text, pattern }: { text: string; pattern?: RegExp | null }) {
  if (!pattern) return text;
  const out: React.ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(pattern)) {
    out.push(text.slice(last, m.index), <mark key={m.index} className="rounded-sm bg-sun/60 text-inherit">{m[0]}</mark>);
    last = m.index + m[0].length;
  }
  return [...out, text.slice(last)];
}

type ItemProps = {
  item: Item;
  isOpen: boolean;
  onToggle: () => void;
  /** Anchor id for links straight to this question. */
  id?: string;
  highlight?: RegExp | null;
};

/** One question. Use <Accordion> for a plain list; use this directly when the parent controls what's open. */
export function AccordionItem({ item, isOpen, onToggle, id, highlight }: ItemProps) {
  const base = useId();
  const btnId = `${base}-b`;
  const panelId = `${base}-p`;
  const linkClass = "font-bold underline decoration-tangerine decoration-2 underline-offset-4";
  return (
    <div
      id={id}
      className={cn(
        "border-hard scroll-mt-36 overflow-hidden rounded-3xl text-ink transition-[box-shadow,background-color] duration-300 lg:scroll-mt-28",
        isOpen ? "bg-sun-100 shadow-hard" : "bg-white hover:shadow-hard-sm",
      )}
    >
      <h3 className="font-display text-lg leading-tight font-bold tracking-tight md:text-xl">
        <button
          id={btnId}
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-4 rounded-3xl px-5 py-5 text-left md:px-7"
        >
          <span>
            <Highlight text={item.q} pattern={highlight} />
          </span>
          <motion.span
            initial={false}
            animate={{ rotate: isOpen ? 135 : 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className={cn(
              "grid size-9 shrink-0 place-items-center rounded-full border-2 border-ink transition-colors",
              isOpen ? "bg-ink text-sun" : "bg-sun text-ink",
            )}
          >
            <Plus className="size-5" aria-hidden />
          </motion.span>
        </button>
      </h3>
      {/* Closed answers stay in the HTML (for search engines) but can't be focused or read until opened. */}
      <motion.div
        id={panelId}
        role="region"
        aria-labelledby={btnId}
        inert={!isOpen}
        data-answer
        className="overflow-hidden"
        initial={false}
        animate={isOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      >
        <p className="px-5 pb-6 text-base text-charcoal md:px-7 md:text-lg">
          <Highlight text={item.a} pattern={highlight} />
        </p>
        {item.links && (
          <p className="-mt-3 flex flex-wrap gap-x-5 gap-y-2 px-5 pb-6 md:px-7">
            {item.links.map((l) =>
              l.href.startsWith("http") ? (
                <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  {l.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : (
                <Link key={l.href} href={l.href} className={linkClass}>
                  {l.label}
                </Link>
              ),
            )}
          </p>
        )}
      </motion.div>
    </div>
  );
}

export function Accordion({ items, className, defaultOpen = 0 }: { items: Item[]; className?: string; defaultOpen?: number | null }) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  return (
    <div className={cn("flex flex-col gap-3", className)}>
      {items.map((item, i) => (
        <AccordionItem key={item.q} item={item} isOpen={open === i} onToggle={() => setOpen(open === i ? null : i)} />
      ))}
    </div>
  );
}
