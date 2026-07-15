import { memo } from "react";
import { cn } from "@/lib/cn";

type StepBadgeProps = {
  children: string;
  className?: string;
};

function StepBadgeComponent({ children, className }: StepBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex size-12 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-primary-navy)] font-[family-name:var(--font-heading)] text-xl font-bold leading-7 text-[var(--color-white)]",
        className,
      )}
      aria-hidden
    >
      {children}
    </span>
  );
}

export const StepBadge = memo(StepBadgeComponent);
