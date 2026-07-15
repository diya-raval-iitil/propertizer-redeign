import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  children: ReactNode;
};

export function Badge({ className, children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[var(--radius-pill)] bg-[var(--color-lavender)] px-4 py-1 font-[family-name:var(--font-navigation)] text-xs font-bold leading-3 tracking-[0.0375rem] text-[var(--color-primary-navy)]",
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
