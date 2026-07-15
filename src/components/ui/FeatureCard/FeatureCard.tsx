import type { ReactNode } from "react";
import { memo } from "react";
import { motion } from "framer-motion";
import { hoverLift } from "@/animations";
import { IconContainer } from "@/components/ui/IconContainer";
import { cn } from "@/lib/cn";

type FeatureCardProps = {
  icon: ReactNode;
  title: string;
  description: string;
  iconTone?: "lavender" | "lavenderAlt" | "mint" | "navy";
  className?: string;
};

function FeatureCardComponent({
  icon,
  title,
  description,
  iconTone = "lavender",
  className,
}: FeatureCardProps) {
  return (
    <motion.article
      className={cn(
        "flex h-full flex-col gap-4 rounded-[var(--radius-sm)] border border-[var(--color-card-border)] bg-[var(--color-white)] p-[33px] shadow-[var(--shadow-xs)] will-change-transform",
        className,
      )}
      variants={hoverLift}
      initial="rest"
      whileHover="hover"
    >
      <IconContainer tone={iconTone} size="md" aria-hidden>
        {icon}
      </IconContainer>
      <h3 className="pt-[7px] font-[family-name:var(--font-heading)] text-lg font-normal leading-[1.6] text-[var(--color-primary-navy)]">
        {title}
      </h3>
      <p className="font-[family-name:var(--font-body)] text-sm font-normal leading-5 text-[var(--color-body)]">
        {description}
      </p>
    </motion.article>
  );
}

export const FeatureCard = memo(FeatureCardComponent);
