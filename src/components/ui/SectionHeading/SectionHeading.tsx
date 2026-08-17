import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type SectionHeadingProps = HTMLAttributes<HTMLDivElement> & {
  eyebrow?: string;
  title: string;
  description?: string;
  button?: ReactNode;
  align?: "left" | "center";
  /** Light surfaces use blue eyebrow; dark sections use mint. */
  tone?: "light" | "dark";
  titleId?: string;
  titleClassName?: string;
  descriptionClassName?: string;
};

/** Shared section header — eyebrow, heading, optional subtitle/button. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  button,
  align = "left",
  tone = "light",
  titleId,
  titleClassName,
  descriptionClassName,
  className,
  ...props
}: SectionHeadingProps) {
  const isDark = tone === "dark";
  const hasDescription = Boolean(description);
  const hasButton = Boolean(button);
  const hasRightContent = hasDescription || hasButton;

  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-y-[0.9375rem]",
        hasRightContent
          ? "desktop:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] desktop:gap-x-12"
          : "desktop:grid-cols-1",
        align === "center" && "text-center",
        className,
      )}
      {...props}
    >
      {eyebrow ? (
        <p
          className={cn(
            "uppercase text-lg mobile:text-xl tablet:text-xl laptop:text-2xl desktop:col-span-full",
            "text-eyebrow",
            isDark ? "text-[var(--color-white)]" : "text-black",
          )}
        >
          {eyebrow}
        </p>
      ) : null}

      <h2
        id={titleId}
        className={cn(
          "min-w-0 capitalize text-[30px] mobile:text-[36px] tablet:text-[40px] laptop:text-[48px] desktop:text-[56px]",
          isDark && "text-[var(--color-white)]!",
          titleClassName,
        )}
      >
        {title}
      </h2>

      {hasButton ? (
        <div className="flex items-start desktop:justify-end">
          {button}
        </div>
      ) : description ? (
        <p
          className={cn(
            "min-w-0 font-normal text-lg mobile:text-xl tablet:text-xl laptop:text-2xl",
            isDark
              ? "leading-[28.8px] text-[var(--color-white)]"
              : "leading-6 text-[var(--color-body)]",
            descriptionClassName,
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

/** Alias used by Phase 2+ section docs. */
export const SectionHeader = SectionHeading;