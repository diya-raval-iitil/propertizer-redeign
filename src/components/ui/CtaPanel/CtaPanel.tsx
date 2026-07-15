import type { ReactNode } from "react";
import { memo } from "react";
import { cn } from "@/lib/cn";

type CtaPanelProps = {
  children: ReactNode;
  className?: string;
};

function CtaPanelComponent({ children, className }: CtaPanelProps) {
  return (
    <div
      className={cn(
        "relative flex w-full flex-col items-center justify-between gap-10 overflow-hidden rounded-[40px] bg-[var(--color-primary-navy)] p-10 laptop:flex-row laptop:gap-8",
        className,
      )}
    >
      {children}
    </div>
  );
}

export const CtaPanel = memo(CtaPanelComponent);
