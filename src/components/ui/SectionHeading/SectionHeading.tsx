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
        "flex flex-col gap-[0.9375rem]",
        align === "center" && "items-center text-center",
        className,
      )}
      {...props}
    >
      {eyebrow ? (
        <p
          className={cn(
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
          "text-h2",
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
              ? "pt-[8.6px] text-lg leading-[28.8px] text-[var(--color-soft-body-on-navy)]"
              : cn(
                  "text-base leading-6 text-[var(--color-body)]",
                  eyebrow && "pt-[9px]",
                ),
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
