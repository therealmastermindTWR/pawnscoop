"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, Link2, Mail, MessageSquareText, RotateCcw, Share2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useToast } from "@/components/providers/ToastProvider";
import { PawIcon } from "@/components/ui/Icons";
import { referral, site } from "@/lib/content";
import { cn } from "@/lib/utils";

const LINK = `${site.url}/`;

/** Copies text, including in browsers that block the modern clipboard API. */
async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const el = document.createElement("textarea");
    el.value = text;
    el.style.cssText = "position:fixed;top:0;opacity:0";
    document.body.appendChild(el);
    el.select();
    const ok = document.execCommand("copy");
    el.remove();
    return ok;
  }
}

/** Gold paws and sparkles that pop out of the button. Decoration for "link copied", nothing else. */
function Burst() {
  return (
    <span aria-hidden className="pointer-events-none absolute inset-0 grid place-items-center">
      {Array.from({ length: 10 }, (_, i) => {
        const a = (i / 10) * Math.PI * 2;
        return (
          <motion.span
            key={i}
            className={cn("absolute", i % 2 ? "text-sun" : "text-tangerine")}
            initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
            animate={{ x: Math.cos(a) * 120, y: Math.sin(a) * 52, scale: [0, 1.1, 0.6], opacity: [1, 1, 0], rotate: i * 40 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            {i % 2 ? <PawIcon className="size-4" /> : <span className="block size-2 rotate-45 bg-current" />}
          </motion.span>
        );
      })}
    </span>
  );
}

/** "Copy Website Link" with a success state. If copying is blocked, the link is shown so it can be copied by hand. */
export function CopyLinkButton({ className, tone = "dark" }: { className?: string; tone?: "dark" | "outline" }) {
  const toast = useToast();
  const reduce = useReducedMotion();
  const [copied, setCopied] = useState(0);
  const [blocked, setBlocked] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    if (!(await copyText(LINK))) return setBlocked(true);
    setBlocked(false);
    toast("Link copied! Send it to a friend.");
    setCopied((n) => n + 1);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(0), 2600);
  };

  return (
    <span className={cn("relative inline-flex flex-col gap-2", className)}>
      {copied > 0 && !reduce && <Burst key={copied} />}
      <button
        type="button"
        onClick={copy}
        className={cn(
          "relative inline-flex h-14 w-full items-center justify-center gap-2 rounded-full border-[1.5px] px-6 font-display text-lg font-bold whitespace-nowrap transition-[transform,background-color,color] duration-300 hover:-translate-y-0.5 active:translate-y-0",
          copied ? "border-sun bg-sun text-ink" : tone === "dark" ? "border-ink bg-ink text-white" : "border-current text-white hover:bg-white/10",
        )}
      >
        {copied ? <Check className="size-5" strokeWidth={3} aria-hidden /> : <Link2 className="size-5" aria-hidden />}
        {copied ? "Link Copied" : "Copy Website Link"}
      </button>
      {blocked && (
        <input
          readOnly
          autoFocus
          value={LINK}
          onFocus={(e) => e.target.select()}
          aria-label="Your browser blocked copying. Select and copy this link"
          className="h-12 w-full rounded-full border-2 border-ink bg-white px-5 text-center text-base font-semibold text-ink"
        />
      )}
    </span>
  );
}

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2Zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23 4.54 0 8.23 3.69 8.23 8.23 0 4.55-3.69 8.24-8.23 8.24Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.13-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.13-.56-1.35-.76-1.84-.2-.48-.4-.42-.56-.43h-.48c-.16 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.6.19 1.14.16 1.56.1.48-.07 1.47-.6 1.68-1.18.2-.58.2-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z" />
  </svg>
);

/** Editable message plus ways to send it. Every option opens the visitor's own app; nothing is sent or tracked from here. */
export function SharePanel() {
  const toast = useToast();
  const [message, setMessage] = useState(referral.shareMessage);
  const [canShare, setCanShare] = useState(false);
  useEffect(() => setCanShare(typeof navigator.share === "function"), []);

  const text = encodeURIComponent(message);
  const options = [
    { label: "Text", icon: MessageSquareText, href: `sms:?&body=${text}` },
    { label: "WhatsApp", icon: WhatsAppIcon, href: `https://wa.me/?text=${text}`, external: true },
    { label: "Email", icon: Mail, href: `mailto:?subject=${encodeURIComponent(referral.shareSubject)}&body=${text}` },
  ];

  const nativeShare = async () => {
    try {
      await navigator.share({ title: site.name, text: message });
    } catch (e) {
      // Closing the share sheet isn't an error.
      if ((e as Error).name !== "AbortError") toast("Sharing isn't available here. Try one of the other options.");
    }
  };

  return (
    <div className="border-hard flex flex-col gap-5 rounded-[2rem] bg-sun p-5 text-ink shadow-hard-lg sm:p-7 md:p-8">
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-4">
          <label htmlFor="share-message" className="font-display text-xl font-extrabold">
            Your message
          </label>
          {message !== referral.shareMessage && (
            <button type="button" onClick={() => setMessage(referral.shareMessage)} className="flex min-h-11 items-center gap-1.5 text-sm font-bold underline underline-offset-4">
              <RotateCcw className="size-4" aria-hidden /> Start over
            </button>
          )}
        </div>
        <textarea
          id="share-message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={7}
          className="min-h-[21rem] w-full resize-y rounded-2xl sm:min-h-0 border-2 border-ink bg-white p-4 text-base text-ink outline-offset-2 focus-visible:outline-3 focus-visible:outline-ink"
        />
        <p className="text-sm font-semibold text-ink/80">Make it yours, then choose how to send it.</p>
      </div>

      <AnimatePresence initial={false}>
        {canShare && (
          <motion.button
            type="button"
            onClick={nativeShare}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex h-14 items-center justify-center gap-2 rounded-full bg-ink font-display text-lg font-bold text-sun transition-transform hover:-translate-y-0.5 md:hidden"
          >
            <Share2 className="size-5" aria-hidden /> Share Paw N Scoop
          </motion.button>
        )}
      </AnimatePresence>

      <ul className="grid grid-cols-3 gap-2.5 sm:gap-3">
        {options.map(({ label, icon: Icon, href, external }) => (
          <li key={label}>
            <a
              href={href}
              {...(external && { target: "_blank", rel: "noopener noreferrer" })}
              className="group flex h-full min-h-20 flex-col items-center justify-center gap-1.5 rounded-2xl border-2 border-ink bg-white p-2 font-display text-sm font-bold transition-[transform,background-color,color] duration-300 hover:-translate-y-1 hover:bg-ink hover:text-sun sm:text-base"
            >
              <Icon className="size-6 transition-transform duration-500 ease-spring group-hover:-rotate-12 group-hover:scale-110" aria-hidden />
              <span>
                <span className="sr-only">Share by </span>
                {label}
                {external && <span className="sr-only"> (opens in a new tab)</span>}
              </span>
            </a>
          </li>
        ))}
      </ul>
      <CopyLinkButton className="w-full" />
    </div>
  );
}
