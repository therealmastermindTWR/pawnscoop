import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { PawIcon } from "./Icons";
import { Reveal } from "./Reveal";
import { SplitText } from "./SplitText";

type Props = {
  eyebrow?: string;
  title: string | string[];
  sub?: ReactNode;
  align?: "left" | "center";
  className?: string;
  titleClassName?: string;
  as?: "h1" | "h2";
  id?: string;
  /** Pass "inline" so the heading text appears once in the HTML (see SplitText). */
  textMode?: "duplicate" | "inline";
};

export function SectionHeading({ eyebrow, title, sub, align = "left", className, titleClassName, as = "h2", id, textMode }: Props) {
  const lines = Array.isArray(title) ? title : [title];
  return (
    <div className={cn("flex flex-col gap-5", align === "center" && "items-center text-center", className)}>
      {eyebrow && (
        <Reveal y={16}>
          <p className="eyebrow inline-flex items-center gap-2 rounded-full border border-sun/45 bg-sun/[0.06] px-3.5 py-1.5 text-sun">
            <PawIcon className="size-3.5" /> {eyebrow}
          </p>
        </Reveal>
      )}
      <SplitText as={as} id={id} lines={lines} textMode={textMode} className={cn("font-extrabold", titleClassName ?? "text-[clamp(2.4rem,6.2vw,5.4rem)]")} />
      {sub && (
        <Reveal delay={0.2} y={20} className={cn("text-muted max-w-2xl text-lg md:text-xl", align === "center" && "mx-auto")}>
          {sub}
        </Reveal>
      )}
    </div>
  );
}
