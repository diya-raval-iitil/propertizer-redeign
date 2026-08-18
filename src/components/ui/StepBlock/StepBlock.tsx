import { memo } from "react";
import { motion } from "framer-motion";
import {
  fadeLeft,
  fadeRight,
  mediaReveal,
  scrollRevealProps,
  staggerContainer,
} from "@/animations";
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
  title,
  description,
  checklist,
  image,
  imageAlt,
  layout,
  className,
}: StepBlockProps) {
  const parsedNum = parseInt(number, 10);
  const isOdd = !isNaN(parsedNum) ? parsedNum % 2 !== 0 : true;
  const resolvedLayout = layout ?? (isOdd ? "image-right" : "image-left");

  const imageFirst = resolvedLayout === "image-left";
  const imageReveal = imageFirst ? fadeRight : fadeLeft;
  const contentReveal = imageFirst ? fadeLeft : fadeRight;

  const media = (
    <motion.div
      className="relative min-w-0 flex-1"
      variants={imageReveal}
      {...scrollRevealProps}
    >
      {/* Ghost large number watermark behind image */}
      {/* <span
        className={cn(
          "pointer-events-none absolute top-0 z-0 font-[family-name:var(--font-heading)] text-[7.5rem] font-bold leading-[7.5rem] text-[rgba(0,24,66,0.05)]",
          imageFirst ? "left-[-1rem]" : "right-[-1rem]",
        )}
        aria-hidden
      >
        {number}
      </span> */}

      <div className="relative z-[1] max-w-[500px] rounded-[var(--radius-sm)]">
        <motion.img
          src={image}
          alt={imageAlt}
          loading="lazy"
          decoding="async"
          className="aspect-auto w-full rounded-[var(--radius-sm)] object-cover"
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
      {/* Blue filled circle with step number */}
      <div
        className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full bg-[var(--color-action-blue)] px-8 py-8 text-[26px] font-normal leading-none text-white shadow-md mobile:text-[28px] tablet:text-[30px] laptop:text-[34px]"
        aria-label={`Step ${number}`}
      >
        {number}
      </div>

      {/* Title */}
      <h3 className="pt-2 font-[family-name:var(--font-heading)] text-[1.375rem] font-medium leading-7 text-[var(--color-dark-gray)] mobile:text-[1.5rem] tablet:text-[1.625rem] laptop:text-[1.875rem] laptop:leading-9">
        {title}
      </h3>

      {/* Description */}
      <p className="font-[family-name:var(--font-body)] text-[15px] font-normal leading-[1.8] text-[var(--color-body)] mobile:text-base tablet:text-[17px] laptop:text-lg">
        {description}
      </p>

      {/* Pill / badge labels — matches the rounded tag style in the design */}
      <motion.div
        className="flex flex-wrap gap-4 pt-2"
        variants={staggerContainer}
        {...scrollRevealProps}
      >
        {checklist.map((item) => (
          <motion.span
            key={item}
            className="inline-flex items-center rounded-full bg-white px-3 py-2 text-sm font-normal leading-none text-[var(--color-body)] mobile:text-sm tablet:text-[15px] laptop:text-lg"
            variants={{
              hidden: { opacity: 0, y: 6 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
            }}
          >
            {item}
          </motion.span>
        ))}
      </motion.div>
    </motion.div>
  );

  return (
    <div
      className={cn(
        "flex flex-col items-start gap-10 laptop:flex-row laptop:items-center laptop:gap-16",
        !imageFirst && "laptop:flex-row-reverse",
        className,
      )}
    >
      {content}
      {media}
    </div>
  );
}

export const StepBlock = memo(StepBlockComponent);