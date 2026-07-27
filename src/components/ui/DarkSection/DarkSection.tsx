import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type DarkSectionProps = HTMLAttributes<HTMLElement> & {
  children: ReactNode;
  as?: "section" | "div";
};

export function DarkSection({
  children,
  className,
  as: Component = "section",
  ...props
}: DarkSectionProps) {
  return (
    <Component
      className={cn(
        "bg-[var(--color-primary-navy)] py-10 text-[var(--color-white)]",
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
