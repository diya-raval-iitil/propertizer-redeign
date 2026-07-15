import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type FeatureChipProps = HTMLAttributes<HTMLDivElement> & {
  icon: ReactNode;
  label: string;
};

export function FeatureChip({ icon, label, className, ...props }: FeatureChipProps) {
  return (
    <div
      className={cn(
        "flex min-w-0 flex-1 items-start gap-3",
        className,
      )}
      {...props}
    >
      <span className="mt-0.5 inline-flex shrink-0 items-center justify-center text-[var(--color-primary-blue)]" aria-hidden>
        {icon}
      </span>
      <span className="font-[family-name:var(--font-heading)] text-sm font-bold leading-5 text-[var(--color-ink)]">
        {label}
      </span>
    </div>
  );
}
