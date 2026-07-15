import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type CardProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
};

/** Structural card shell — no marketing content */
export function Card({ className, children, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-white)] p-8 shadow-[var(--shadow-xs)]",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
