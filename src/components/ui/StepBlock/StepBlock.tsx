import { memo } from "react";
import { motion } from "framer-motion";
import {
  fadeLeft,
  fadeRight,
  mediaReveal,
  scrollRevealProps,
  staggerContainer,
} from "@/animations";
import { ChecklistItem } from "@/components/ui/ChecklistItem";
import { StepBadge } from "@/components/ui/StepBlock/StepBadge";
import { cn } from "@/lib/cn";

type StepBlockProps = {
  number: string;
  badge: string;
  title: string;
  description: string;
  checklist: readonly string[];
  image: string;
  imageAlt: string;
  layout?: "image-left" | "image-right";
  className?: string;
};

function StepBlockComponent({
  number,
  badge,
  title,
  description,
  checklist,
  image,
  imageAlt,
  layout = "image-left",
  className,
}: StepBlockProps) {
  const imageFirst = layout === "image-left";
  const imageReveal = imageFirst ? fadeRight : fadeLeft;
  const contentReveal = imageFirst ? fadeLeft : fadeRight;

  const media = (
    <motion.div
      className="relative min-w-0 flex-1"
      variants={imageReveal}
      {...scrollRevealProps}
    >
      <span
        className={cn(
          "pointer-events-none absolute top-0 z-0 font-[family-name:var(--font-heading)] text-[7.5rem] font-bold leading-[7.5rem] text-[rgba(0,24,66,0.05)]",
          imageFirst ? "left-[-1rem]" : "right-[-1rem]",
        )}
        aria-hidden
      >
        {number}
      </span>
      <div className="relative z-[1] rounded-[var(--radius-sm)] border border-[var(--color-header-border)] bg-[rgba(0,24,66,0.05)] p-[33px]">
        <motion.img
          src={image}
          alt={imageAlt}
          loading="lazy"
          decoding="async"
          className="aspect-square w-full rounded-[var(--radius-sm)] object-cover shadow-[var(--shadow-lg)]"
          variants={mediaReveal}
          {...scrollRevealProps}
        />
      </div>
    </motion.div>
  );

  const content = (
    <motion.div
      className="flex min-w-0 flex-1 flex-col gap-[15px]"
      variants={contentReveal}
      {...scrollRevealProps}
    >
      <StepBadge>{badge}</StepBadge>
      <h3 className="pt-[9px] font-[family-name:var(--font-heading)] text-base font-normal leading-6 text-[var(--color-primary-navy)]">
        {title}
      </h3>
      <p className="font-[family-name:var(--font-body)] text-lg font-normal leading-[28.8px] text-[var(--color-body)]">
        {description}
      </p>
      <motion.ul
        className="flex list-none flex-col gap-3 pt-[9px]"
        variants={staggerContainer}
        {...scrollRevealProps}
      >
        {checklist.map((item) => (
          <ChecklistItem key={item} tone="light">
            {item}
          </ChecklistItem>
        ))}
      </motion.ul>
    </motion.div>
  );

  return (
    <div
      className={cn(
        "flex flex-col items-center gap-10 laptop:flex-row laptop:gap-16",
        !imageFirst && "laptop:flex-row-reverse",
        className,
      )}
    >
      {media}
      {content}
    </div>
  );
}

export const StepBlock = memo(StepBlockComponent);
