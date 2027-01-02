"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef, type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  /** Each entry renders on its own line. */
  lines: string[];
  as?: ElementType;
  className?: string;
  lineClassName?: (i: number) => string | undefined;
  /** Extra decoration rendered inside a line (e.g. an underline). Lines are `relative`. */
  lineAddon?: (i: number) => ReactNode;
  mode?: "words" | "chars";
  delay?: number;
  stagger?: number;
  /** "inView" animates when scrolled into view; "manual" animates when `play` is true. */
  trigger?: "inView" | "manual";
  play?: boolean;
  id?: string;
  /**
   * "duplicate" (always used for letter-split text): screen-reader copy + aria-hidden animated copy (heading text appears twice in the HTML).
   * "inline" (default): the animated words ARE the heading text, so it appears once in the HTML for crawlers and
   * assistive tech. Words mode only (letter-split text would be read letter by letter).
   */
  textMode?: "duplicate" | "inline";
};

/**
 * Split-text reveal: words (or letters) slide up from behind a mask.
 * With reduced motion the words appear at once; the starting state is the same either way, because it's server-rendered.
 * Screen readers get the plain sentence; the animated spans are aria-hidden.
 */
export function SplitText({
  lines,
  as: Tag = "h2",
  className,
  lineClassName,
  lineAddon,
  mode = "words",
  delay = 0,
  stagger,
  trigger = "inView",
  play,
  id,
  textMode = "inline",
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const reduce = useReducedMotion();
  const active = trigger === "manual" ? !!play : inView;
  const step = stagger ?? (mode === "chars" ? 0.03 : 0.07);
  let index = 0;

  if (textMode === "inline" && mode === "words") {
    return (
      <Tag ref={ref} id={id} className={className}>
        {lines.map((line, li) => (
          <span key={li} className={cn("relative block", lineClassName?.(li))}>
            {line.split(" ").map((word, wi, arr) => {
              const i = index++;
              return (
                <span key={wi}>
                  <span className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-bottom whitespace-nowrap">
                    <motion.span
                      className="inline-block will-change-transform"
                      initial={{ y: "115%", rotate: 4 }}
                      animate={active ? { y: "0%", rotate: 0 } : undefined}
                      transition={reduce ? { duration: 0 } : { duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: delay + i * step }}
                    >
                      {word}
                    </motion.span>
                  </span>
                  {wi < arr.length - 1 ? " " : li < lines.length - 1 ? " " : null}
                </span>
              );
            })}
            {lineAddon?.(li)}
          </span>
        ))}
      </Tag>
    );
  }

  return (
    <Tag ref={ref} id={id} className={className}>
      <span className="sr-only">{lines.join(" ")}</span>
      <span aria-hidden className="block">
        {lines.map((line, li) => (
          <span key={li} className={cn("relative block", lineClassName?.(li))}>
            {line.split(" ").map((word, wi, arr) => (
              <span key={wi} className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-bottom whitespace-nowrap">
                {(mode === "chars" ? Array.from(word) : [word]).map((piece, pi) => {
                  const i = index++;
                  return (
                    <motion.span
                      key={pi}
                      className="inline-block will-change-transform"
                      initial={{ y: "115%", rotate: mode === "chars" ? 10 : 4 }}
                      animate={active ? { y: "0%", rotate: 0 } : undefined}
                      transition={reduce ? { duration: 0 } : { duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: delay + i * step }}
                    >
                      {piece}
                    </motion.span>
                  );
                })}
                {wi < arr.length - 1 && <span className="inline-block">&nbsp;</span>}
              </span>
            ))}
            {lineAddon?.(li)}
          </span>
        ))}
      </span>
    </Tag>
  );
}
