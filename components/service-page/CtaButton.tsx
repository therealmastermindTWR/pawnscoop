import { MessageSquareText, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { QuoteButton } from "@/components/ui/QuoteButton";
import { site } from "@/lib/content";
import type { Cta } from "@/lib/service-pages/types";

type Props = {
  cta: Cta;
  variant?: "primary" | "dark" | "light" | "outline" | "sun";
  size?: "sm" | "md" | "lg";
  magnetic?: boolean;
  className?: string;
};

/** Renders a config CTA: "booking" → Jobber request form, "phone" → tel: link, "sms" → text message, "link" → internal/external link. */
export function CtaButton({ cta, variant = "primary", size = "lg", magnetic, className }: Props) {
  if (cta.kind === "booking") {
    return (
      <QuoteButton variant={variant} size={size} magnetic={magnetic} className={className}>
        {cta.label}
      </QuoteButton>
    );
  }
  const href = cta.kind === "phone" ? site.phoneHref : cta.kind === "sms" ? site.phoneHref.replace(/^tel:/, "sms:") : cta.href;
  const icon = cta.kind === "phone" ? <Phone className="size-5" aria-hidden /> : cta.kind === "sms" ? <MessageSquareText className="size-5" aria-hidden /> : undefined;
  return (
    <Button
      href={href}
      variant={variant}
      size={size}
      magnetic={magnetic}
      className={className}
      icon={icon}
    >
      {cta.label}
    </Button>
  );
}
