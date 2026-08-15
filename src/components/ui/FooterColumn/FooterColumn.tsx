import type { ReactNode } from "react";
import { memo } from "react";
import { cn } from "@/lib/cn";

type FooterColumnLink = {
  label: string;
  href: string;
};

type FooterColumnProps = {
  title: string;
  links: readonly FooterColumnLink[];
  className?: string;
  children?: ReactNode;
};

function FooterColumnComponent({
  title,
  links,
  className,
  children,
}: FooterColumnProps) {
  return (
    <div className={cn("flex min-w-0 flex-1 flex-col gap-6", className)}>
      <p className="font-[family-name:var(--font-navigation)] text-lg font-bold leading-3 tracking-[0.0375rem] text-[var(--color-white)] uppercase">
        {title}
      </p>
      {children ?? (
        <ul className="flex list-none flex-col gap-1">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="font-[family-name:var(--font-body)] text-sm font-normal leading-5 text-[rgba(255,255,255,0.8)] underline decoration-transparent underline-offset-2 transition-[color,text-decoration-color] duration-[var(--motion-fast)] hover:text-[var(--color-white)] hover:decoration-[var(--color-white)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-mint)]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export const FooterColumn = memo(FooterColumnComponent);
