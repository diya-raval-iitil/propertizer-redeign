import { motion } from "framer-motion";
import { memo } from "react";

import { cardHover } from "@/animations";
import { cn } from "@/lib/cn";

type RoleCardProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  featured?: boolean;
  variant?: "default" | "dark";
  className?: string;
  backgroundColor?: string;
};

function RoleCardComponent({
  eyebrow,
  title,
  description,
  variant = "default",
  className,
  backgroundColor,
}: RoleCardProps) {
  const isDark = variant === "dark";

  return (
    <motion.article
      className={cn(
        "flex flex-col gap-2 rounded-[var(--radius-sm)] border px-6 py-5 will-change-transform",

        isDark
          ? "border-[#17376B] bg-[#09285B]"
          : "border-[var(--color-header-border)] bg-[#F8F8F8] shadow-[2px_2px_4px_rgba(0,0,0,0.08)]",

        className,
      )}
      style={
        backgroundColor
          ? {
              backgroundColor,
            }
          : undefined
      }
      variants={cardHover}
      initial="rest"
      animate="rest"
      whileHover="hover"
    >
       {eyebrow ? (
        <p
          className={cn(
            "desktop:col-span-full uppercase",
            "text-eyebrow",
            isDark
              ? "text-[var(--color-mint)]"
              : "text-[var(--color-primary-blue)]",
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <h3
        className={cn(
          "font-[family-name:var(--font-heading)] text-base font-semibold leading-6",
          isDark
            ? "text-[var(--color-white)]!"
            : "text-[var(--color-primary-navy)]",
        )}
      >
        {title}
      </h3>

      {description && (
        <p
          className={cn(
            "font-[family-name:var(--font-body)] text-sm font-normal leading-5",
            isDark ? "text-[#D7E2F4]" : "text-[var(--color-body)]",
          )}
        >
          {description}
        </p>
      )}
    </motion.article>
  );
}

export const RoleCard = memo(RoleCardComponent);
