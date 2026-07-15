import type { ReactNode } from "react";
import { memo } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

type SectionLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  showArrow?: boolean;
};

function SectionLinkComponent({
  href,
  children,
  className,
  showArrow = true,
}: SectionLinkProps) {
  return (
    <a
      href={href}
      className={cn(
        "group inline-flex items-center gap-2 font-[family-name:var(--font-heading)] text-base font-bold leading-6 text-[var(--color-primary-blue)] underline decoration-transparent underline-offset-4 transition-[color,text-decoration-color] duration-[var(--motion-fast)] hover:text-[var(--color-primary-navy)] hover:decoration-[var(--color-primary-navy)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary-blue)]",
        className,
      )}
    >
      <span>{children}</span>
      {showArrow ? (
        <ArrowRight className="size-4" strokeWidth={2.5} aria-hidden />
      ) : null}
    </a>
  );
}

export const SectionLink = memo(SectionLinkComponent);
