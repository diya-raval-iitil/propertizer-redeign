import type { ReactNode } from "react";
import { memo } from "react";
import { motion } from "framer-motion";
import { cardHover } from "@/animations";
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
      variants={cardHover}
      initial="rest"
      animate="rest"
      whileHover="hover"
    >
      {/* The shrink-0 on IconContainer ensures that the flex container itself 
        does not compress, and we pass down CSS classes to force its children 
        to retain their dimensions.
      */}
      <IconContainer 
        tone={iconTone} 
        size="md" 
        aria-hidden 
        className="shrink-0 flex items-center justify-center"
      >
        <div className="flex items-center justify-center shrink-0 size-full [&_img]:shrink-0 [&_img]:object-contain">
          {icon}
        </div>
      </IconContainer>
      <h3 className="pt-[7px] font-[family-name:var(--font-heading)] text-lg font-normal leading-[28.8px] text-[var(--color-primary-navy)]">
        {title}
      </h3>
      <p className="font-[family-name:var(--font-body)] text-sm font-normal leading-5 text-[var(--color-body)]">
        {description}
      </p>
    </motion.article>
  );
}

export const FeatureCard = memo(FeatureCardComponent);