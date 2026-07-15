import type { ReactNode } from "react";
import { memo } from "react";
import { cn } from "@/lib/cn";

type ComparisonCellProps = {
  children: ReactNode;
  as?: "th" | "td";
  align?: "left" | "center";
  highlighted?: boolean;
  header?: boolean;
  className?: string;
  scope?: "col" | "row";
};

function ComparisonCellComponent({
  children,
  as,
  align = "left",
  highlighted = false,
  header = false,
  className,
  scope,
}: ComparisonCellProps) {
  const Tag = as ?? (header || scope === "row" ? "th" : "td");

  return (
    <Tag
      scope={scope}
      className={cn(
        "px-6 py-[27px] align-middle font-[family-name:var(--font-heading)]",
        align === "center" && "text-center",
        highlighted && "bg-[rgba(0,84,205,0.06)]",
        header &&
          "bg-[var(--color-primary-navy)] text-base font-bold leading-6 text-[var(--color-white)]",
        header &&
          highlighted &&
          "border-x border-[rgba(255,255,255,0.1)] bg-[rgba(0,84,205,0.1)] text-[var(--color-primary-blue)]",
        !header && "text-base font-bold leading-6 text-[var(--color-ink)]",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

export const ComparisonCell = memo(ComparisonCellComponent);
