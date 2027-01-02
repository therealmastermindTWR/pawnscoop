"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { MessageSquareText, Phone } from "lucide-react";
import { useState } from "react";
import { PawIcon } from "@/components/ui/Icons";
import { site } from "@/lib/content";

/** Mobile-only sticky bar (Call, Text, Get My Free Quote) that springs in once the hero's own buttons scroll away. */
export function FloatingQuote() {
  const { scrollY } = useScroll();
  const [show, setShow] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => setShow(y > 640));

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          role="region"
          aria-label="Contact Paw N Scoop"
          initial={{ y: "130%" }}
          animate={{ y: 0 }}
          exit={{ y: "130%" }}
          transition={{ type: "spring", stiffness: 380, damping: 30 }}
          className="fixed inset-x-3 z-[80] flex gap-2 rounded-full border border-sun/40 bg-ink/95 p-1.5 shadow-hard-lg md:hidden"
          style={{ bottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}
        >
          <a
            href={site.phoneHref}
            aria-label={`Call ${site.phone}`}
            className="flex h-12 w-14 shrink-0 flex-col items-center justify-center gap-0.5 rounded-full border border-white/25 font-display text-xs leading-none font-bold text-white transition-transform active:scale-95"
          >
            <Phone className="size-4 text-sun" aria-hidden /> Call
          </a>
          <a
            href={site.smsHref}
            aria-label={`Text ${site.phone}`}
            className="flex h-12 w-14 shrink-0 flex-col items-center justify-center gap-0.5 rounded-full border border-white/25 font-display text-xs leading-none font-bold text-white transition-transform active:scale-95"
          >
            <MessageSquareText className="size-4 text-sun" aria-hidden /> Text
          </a>
          <a
            href={site.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-sun px-3 font-display text-sm min-[360px]:text-base font-bold whitespace-nowrap text-ink transition-transform active:scale-95"
          >
            <motion.span className="max-[359px]:hidden" animate={{ rotate: [0, -14, 12, -6, 0] }} transition={{ duration: 0.7, delay: 0.5, repeat: Infinity, repeatDelay: 5 }}>
              <PawIcon className="size-5" />
            </motion.span>
            Get My Free Quote
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
