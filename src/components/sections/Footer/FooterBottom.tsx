import { memo } from "react";
import { cn } from "@/lib/cn";
import { footerContent } from "@/content";

type FooterBottomProps = {
  className?: string;
};

function FooterBottomComponent({ className }: FooterBottomProps) {
  return (
    <div
      className={cn(
        "flex w-full flex-col items-start justify-between gap-6 border-t border-[rgba(255,255,255,0.1)] pb-8 pt-[33px] tablet:flex-row tablet:items-center",
        className,
      )}
    >
      <p className="font-[family-name:var(--font-body)] text-xs font-normal leading-4 text-[rgba(255,255,255,0.6)]">
        {footerContent.bottom.copyright}
      </p>
      <nav aria-label="Legal">
        <ul className="flex list-none flex-col gap-4 tablet:flex-row tablet:gap-6">
          {footerContent.bottom.links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                {...("external" in link && link.external
                  ? {
                      target: "_blank" as const,
                      rel: "noopener noreferrer",
                    }
                  : {})}
                className="font-[family-name:var(--font-body)] text-xs font-normal leading-4 text-[rgba(255,255,255,0.6)] transition-colors duration-[var(--motion-fast)] hover:text-[var(--color-white)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-mint)]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

export const FooterBottom = memo(FooterBottomComponent);
