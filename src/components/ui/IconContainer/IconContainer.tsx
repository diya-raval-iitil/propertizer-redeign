import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type IconContainerTone = "lavender" | "lavenderAlt" | "mint" | "navy" | "transparent";

type IconContainerProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
  tone?: IconContainerTone;
  size?: "sm" | "md" | "lg";
};

const toneClasses: Record<IconContainerTone, string> = {
  lavender: "bg-[#d9e2ff] text-[var(--color-primary-blue)]",
  lavenderAlt: "bg-[var(--color-lavender)] text-[var(--color-primary-blue)]",
  mint: "bg-[var(--color-mint-soft)] text-[var(--color-primary-navy)]",
  navy: "bg-[var(--color-navy-deep)] text-[var(--color-white)]",
  transparent: "bg-transparent",
};

const sizeClasses = {
  sm: "size-10",
  md: "size-12",
  lg: "size-20",
} as const;

export function IconContainer({
  children,
  tone = "lavender",
  size = "md",
  className,
  ...props
}: IconContainerProps) {
  return (
    <div
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-[var(--radius-sm)]",
        sizeClasses[size],
        toneClasses[tone],
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
