import type { ReactNode } from "react";
import { memo } from "react";
import { cn } from "@/lib/cn";

type ComparisonRowProps = {
  children: ReactNode;
  header?: boolean;
  className?: string;
};

function ComparisonRowComponent({
  children,
  header = false,
  className,
}: ComparisonRowProps) {
  return (
    <tr
      className={cn(
        !header &&
          "border-b border-[var(--color-header-border)] transition-colors duration-[var(--motion-fast)] last:border-b-0 hover:bg-[rgba(0,84,205,0.03)]",
        className,
      )}
    >
      {children}
    </tr>
  );
}

export const ComparisonRow = memo(ComparisonRowComponent);
