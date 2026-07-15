import type { ReactNode } from "react";
import { memo } from "react";
import { cn } from "@/lib/cn";

type ComplianceItemProps = {
  icon: ReactNode;
  title: string;
  description?: string;
  className?: string;
};

function ComplianceItemComponent({
  icon,
  title,
  description,
  className,
}: ComplianceItemProps) {
  return (
    <div className={cn("flex items-start gap-2", className)}>
      <span
        className="inline-flex size-[22px] shrink-0 items-center justify-center text-[var(--color-primary-blue)]"
        aria-hidden
      >
        {icon}
      </span>
      <div className="flex min-w-0 flex-col gap-1">
        <p className="font-[family-name:var(--font-heading)] text-sm font-bold leading-5 text-[var(--color-primary-navy)]">
          {title}
        </p>
        {description ? (
          <p className="font-[family-name:var(--font-body)] text-sm font-normal leading-5 text-[var(--color-body)]">
            {description}
          </p>
        ) : null}
      </div>
    </div>
  );
}

export const ComplianceItem = memo(ComplianceItemComponent);
