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
        "flex flex-col gap-2 rounded-[var(--radius-sm)] border p-10 will-change-transform",

        isDark
          ? "border-[#17376B] bg-[#09285B]"
          : "border-[#2323231A] bg-[#F8F8F8] shadow-[2px_2px_4px_rgba(0,0,0,0.08)]",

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
            "text-eyebrow text-2xl tablet:text-xl max-[767px]:text-lg",
            isDark ? "text-[var(--color-white)]!" : "text-black",
          )}
        >
          {eyebrow}
        </p>
      ) : null}

      <motion.div className="flex flex-col gap-6">
        <h3
          className={cn(
            "font-[family-name:var(--font-heading)] text-3xl font-normal leading-6 tablet:text-2xl max-[767px]:text-xl",
            isDark
              ? "text-[var(--color-white)]!"
              : "text-[var(--color-dark-gray)]",
          )}
        >
          {title}
        </h3>

        {description && (
          <p
            className={cn(
              "font-[family-name:var(--font-body)] text-xl font-normal leading-5 tablet:text-lg max-[767px]:text-base",
              isDark ? "text-[#D7E2F4]" : "text-[var(--color-body)]",
            )}
          >
            {description}
          </p>
        )}
      </motion.div>
    </motion.article>
  );
}

export const RoleCard = memo(RoleCardComponent);
