import { memo } from "react";
import { motion } from "framer-motion";
import { cardHover } from "@/animations";
import { cn } from "@/lib/cn";

type RoleCardProps = {
  title: string;
  description: string;
  href?: string;
  iconTone?: "lavender" | "lavenderAlt" | "mint" | "navy";
  featured?: boolean;
  className?: string;
};

function RoleCardComponent({
  title,
  description,

  href,
  iconTone = "lavender",
  featured = false,
  className,
}: RoleCardProps) {
  return (
    <motion.article
      className={cn(
        "flex flex-col gap-2 rounded-[var(--radius-sm)] border border-[var(--color-header-border)] bg-[#F8F8F8] px-6 py-6 shadow-[2px_2px_4px_rgba(0,0,0,0.08)] will-change-transform",
        className,
      )}
      variants={cardHover}
      initial="rest"
      animate="rest"
      whileHover="hover"
    >
      <h3 className="font-[family-name:var(--font-heading)] text-base font-semibold leading-6 text-[var(--color-primary-navy)]">
        {title}
      </h3>

      <p className="font-[family-name:var(--font-body)] text-sm font-normal leading-5 text-[var(--color-body)]">
        {description}
      </p>
    </motion.article>
  );
}

export const RoleCard = memo(RoleCardComponent);
