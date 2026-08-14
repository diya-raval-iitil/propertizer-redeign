import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type SectionHeadingProps = HTMLAttributes<HTMLDivElement> & {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  /** Light surfaces use blue eyebrow; dark sections use mint. */
  tone?: "light" | "dark";
  titleId?: string;
  titleClassName?: string;
  descriptionClassName?: string;
  children?: ReactNode;
};

/** Shared section header — eyebrow, heading, optional subtitle. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  titleId,
  titleClassName,
  descriptionClassName,
  className,
  children,
  ...props
}: SectionHeadingProps) {
  const isDark = tone === "dark";

  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-y-[0.9375rem]",
        "desktop:grid-cols-[1fr_1fr] desktop:gap-x-12",
        align === "center" && "text-center",
        className,
      )}
      {...props}
    >
      {eyebrow ? (
        <p
          className={cn(
            "desktop:col-span-2 uppercase",
            "text-eyebrow",
            isDark
              ? "text-[var(--color-mint)]"
              : "text-[var(--color-primary-blue)]",
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        id={titleId}
        className={cn(
          "text-h2 capitalize",
          isDark && "text-[var(--color-white)]",
          titleClassName,
        )}
      >
        {title}
      </h2>

      {description ? (
        <p
          className={cn(
            "max-w-2xl font-normal",
            isDark
              ? "text-lg leading-[28.8px] text-[var(--color-soft-body-on-navy)]"
              : "text-base leading-6 text-[var(--color-body)]",
            descriptionClassName,
          )}
        >
          {description}
        </p>
      ) : null}
      {children}
    </div>
  );
}

/** Alias used by Phase 2+ section docs. */
export const SectionHeader = SectionHeading;
