import type { InputHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type InputProps = InputHTMLAttributes<HTMLInputElement>;

export function Input({ className, ...props }: InputProps) {
  return (
    <input
      className={cn(
        "w-full rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-white)] px-4 py-3 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-body)]/60",
        className,
      )}
      {...props}
    />
  );
}
