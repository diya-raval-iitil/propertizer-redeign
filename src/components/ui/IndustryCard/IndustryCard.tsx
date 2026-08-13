import { memo } from "react";
import { motion } from "framer-motion";
import { cardHover } from "@/animations";
import { cn } from "@/lib/cn";

type IndustryCardProps = {
  image: string;
  title: string;
  description: string;
  index: number;
  className?: string;
};

function IndustryCardComponent({
  image,
  title,
  description,
  index,
  className,
}: IndustryCardProps) {
  const imageOnLeft = index % 2 === 0;

  return (
    <motion.article
      className={cn(
        "relative flex min-w-0 items-center rounded-[var(--radius-sm)] border border-white/10 bg-[#092657] px-6 py-7 text-white transform-gpu tablet:min-h-[106px] tablet:px-5 tablet:py-5 laptop:min-h-[106px] laptop:px-5 laptop:py-5",

        // Mobile only
        "max-[767px]:flex-col max-[767px]:items-stretch max-[767px]:gap-5 max-[767px]:px-4 max-[767px]:py-5 max-[767px]:pb-14",
        className,
      )}
      variants={cardHover}
      initial="rest"
      animate="rest"
      whileHover="hover"
    >
      <div
        className={cn(
          "relative z-10 flex max-w-full flex-col gap-2 laptop:max-w-[52%]",
          imageOnLeft ? "laptop:ml-[44%]" : "",

          // Mobile only
          "max-[767px]:order-2 max-[767px]:ml-0 max-[767px]:max-w-full",
        )}
      >
        <h3 className="font-[family-name:var(--font-heading)] text-xl font-semibold leading-7 text-white! max-[767px]:text-lg max-[767px]:leading-6">
          {title}
        </h3>

        <p className="font-[family-name:var(--font-body)] text-sm font-normal leading-5 text-white/80 max-[767px]:text-sm max-[767px]:leading-5">
          {description}
        </p>
      </div>

      <img
        src={image}
        alt={`${title} property solutions`}
        loading="lazy"
        decoding="async"
        className={cn(
          "relative order-first mb-5 h-40 w-full rounded-[14px] object-cover shadow-[0_10px_24px_rgba(0,0,0,0.16)] tablet:absolute tablet:top-1/2 tablet:mb-0 tablet:h-[146px] tablet:w-[286px] tablet:-translate-y-1/2 laptop:w-[286px]",
          imageOnLeft
            ? "tablet:left-[10%]"
            : "tablet:right-[10%]",

          // Mobile only
          "max-[767px]:order-1 max-[767px]:static max-[767px]:mb-0 max-[767px]:h-[180px] max-[767px]:w-full max-[767px]:translate-y-0 max-[767px]:object-cover",
        )}
      />

      <span
        className={cn(
          "absolute -bottom-5 z-20 inline-flex size-10 items-center justify-center rounded-full bg-[var(--color-primary-blue)] font-[family-name:var(--font-heading)] text-lg font-bold text-white tablet:bottom-auto tablet:top-1/2 tablet:size-10 tablet:-translate-y-1/2",
          imageOnLeft
            ? "right-4 tablet:-left-5"
            : "right-4 tablet:-right-5",

          // Mobile only
          "max-[767px]:right-4 max-[767px]:bottom-3 max-[767px]:top-auto max-[767px]:left-auto max-[767px]:size-10 max-[767px]:translate-y-0",
        )}
        aria-label={`Solution ${index}`}
      >
        {index}
      </span>
    </motion.article>
  );
}

export const IndustryCard = memo(IndustryCardComponent);