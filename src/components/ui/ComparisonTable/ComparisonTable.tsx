import type { ReactNode } from "react";
import { memo } from "react";
import { cn } from "@/lib/cn";

type ComparisonTableProps = {
  children: ReactNode;
  caption: string;
  className?: string;
};

function ComparisonTableComponent({
  children,
  caption,
  className,
}: ComparisonTableProps) {
  return (
    <div className="w-full">
      <table
        className={cn(
          "w-full border-collapse overflow-hidden rounded-[var(--radius-sm)] bg-[var(--color-white)] shadow-[var(--shadow-xs)]",
          className,
        )}
      >
        <caption className="sr-only">{caption}</caption>
        {children}
      </table>
    </div>
  );
}

export const ComparisonTable = memo(ComparisonTableComponent);
