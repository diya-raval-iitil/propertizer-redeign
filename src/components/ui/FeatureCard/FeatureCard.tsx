import type { ReactNode } from "react";
import { memo } from "react";
import { motion } from "framer-motion";

import { cardHover } from "@/animations";
import { cn } from "@/lib/cn";

type FeatureCardProps = {
  icon?: ReactNode;
  title: string;
  description?: string;
  iconTone?: "lavender" | "lavenderAlt" | "mint" | "navy";
  className?: string;
  titleClassName?: string;
  descripitonClassName?: string;
};

function FeatureCardComponent({
  icon,
  title,
  description,
  className,
  titleClassName,
  descripitonClassName,
}: FeatureCardProps) {
  const hasIcon = Boolean(icon);

  return (
    <motion.article
      className={cn(
        "group relative flex h-full min-h-[272px] flex-col overflow-visible",
        hasIcon ? "rounded-[8px_8px_0_8px]" : "rounded-[8px]",
        "border border-[#E0E1E5]",
        "bg-[#F5F5F6]",
        "p-8",
        "shadow-none!",
        "will-change-transform",
        className,
      )}
      variants={cardHover}
      initial="rest"
      animate="rest"
      whileHover="hover"
    >
      {/* Content */}
      <div
        className={cn(
          "relative z-10 flex flex-col",
          // Reserve clearance for the icon (82px zone) beyond the
          // article's own p-8 bottom padding, so long descriptions
          // never push the card's edge past the icon.
          hasIcon && "pb-[52px]",
        )}
      >
        <h3
          className={cn(
            "max-w-[250px]",
            "font-[family-name:var(--font-heading)]",
            "text-[24px]",
            "font-normal",
            "leading-[1.2]",
            "tracking-[-0.01em]",
            "text-[#111111]",
            titleClassName,
          )}
        >
          {title}
        </h3>

        <p
          className={cn(
            "mt-6",
            "max-w-[255px]",
            "font-[family-name:var(--font-body)]",
            "text-[16px]",
            "font-normal",
            "leading-[28px]",
            "tracking-[-0.01em]",
            "text-[#6B6B6B]",
            descripitonClassName
          )}
        >
          {description}
        </p>
      </div>

      {/* Icon - only rendered when provided */}
      {hasIcon && (
        <>
          {/* White cut-out behind the circular icon */}
          <div
            aria-hidden="true"
            className={cn(
              "absolute bottom-[-1px] right-[-1px] z-10",
              "size-[82px]",
              "rounded-tl-[58px]",
              "bg-[var(--color-white)]",
            )}
          />

          {/* Circular icon */}
          <div
            aria-hidden="true"
            className={cn(
              "absolute bottom-0 right-0 z-20",
              "flex size-[60px] items-center justify-center",
              "rounded-full",
              "border-0",
              "bg-[#06245C]",
              "text-white",
            )}
          >
            <div className="flex size-8 items-center justify-center">
              {icon}
            </div>
          </div>
        </>
      )}
    </motion.article>
  );
}

export const FeatureCard = memo(FeatureCardComponent);