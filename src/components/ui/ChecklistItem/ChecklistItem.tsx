import type { ReactNode } from "react";
import { memo } from "react";
import { Check } from "lucide-react";
import { motion } from "framer-motion";
import { staggerItem } from "@/animations";
import { cn } from "@/lib/cn";

type ChecklistItemProps = {
  children: ReactNode;
  className?: string;
  iconClassName?: string;
  /** Dark sections use mint checks; light surfaces use primary blue. */
  tone?: "light" | "dark";
};

function ChecklistItemComponent({
  children,
  className,
  iconClassName,
  tone = "dark",
}: ChecklistItemProps) {
  const isLight = tone === "light";

  return (
    <motion.li
      className={cn(
        "flex items-center",
        isLight ? "gap-2" : "gap-3",
        className,
      )}
      variants={staggerItem}
    >
      <span
        className={cn(
          "inline-flex shrink-0 items-center justify-center",
          isLight
            ? "size-3 text-[var(--color-primary-blue)]"
            : "size-5 text-[var(--color-mint)]",
          iconClassName,
        )}
        aria-hidden
      >
        <Check
          className={isLight ? "size-3" : "size-5"}
          strokeWidth={isLight ? 3 : 2.5}
        />
      </span>
      <span
        className={cn(
          "font-[family-name:var(--font-heading)] font-normal",
          isLight
            ? "text-sm leading-5 text-[var(--color-body)]"
            : "text-base leading-6 text-[var(--color-white)]",
        )}
      >
        {children}
      </span>
    </motion.li>
  );
}

export const ChecklistItem = memo(ChecklistItemComponent);
