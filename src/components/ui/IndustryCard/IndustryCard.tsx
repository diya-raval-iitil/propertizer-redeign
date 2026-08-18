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
        "relative flex min-w-0 items-center rounded-[var(--radius-sm)] border border-white/10 bg-[#0019450A] px-6 py-7 text-white transform-gpu tablet:min-h-[106px] tablet:px-5 tablet:py-5 laptop:min-h-[106px] laptop:px-5 laptop:py-5",

        // 768px - 1024px + Mobile
        "max-[1024px]:flex-col max-[1024px]:items-stretch max-[1024px]:gap-5 max-[1024px]:px-4 max-[1024px]:py-5 max-[1024px]:pb-14",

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

          // 768px - 1024px + Mobile
          "max-[1024px]:order-2 max-[1024px]:ml-0 max-[1024px]:max-w-full",
        )}
      >
        <h3 className="font-[family-name:var(--font-heading)] text-2xl font-normal leading-7 text-white! tablet:text-xl laptop:text-[22px] max-[1024px]:text-lg max-[1024px]:leading-6">
          {title}
        </h3>

        <p className="font-[family-name:var(--font-body)] text-lg font-normal leading-5 text-white/80 tablet:text-base laptop:text-[17px] max-[1024px]:text-sm max-[1024px]:leading-5">
          {description}
        </p>
      </div>

      <img
        src={image}
        alt={`${title} property solutions`}
        loading="lazy"
        decoding="async"
        className={cn(
          "relative order-first mb-5 h-40 w-full rounded-[24px] object-cover shadow-[0_10px_24px_rgba(0,0,0,0.16)] tablet:absolute tablet:top-1/2 tablet:mb-0 tablet:h-[146px] tablet:w-[286px] tablet:-translate-y-1/2 laptop:w-[286px]",
          imageOnLeft ? "tablet:left-[10%]" : "tablet:right-[10%]",

          // 768px - 1024px + Mobile
          "max-[1024px]:order-1 max-[1024px]:!static max-[1024px]:!mb-0 max-[1024px]:!h-[180px] max-[1024px]:!w-full max-[1024px]:!translate-y-0 max-[1024px]:!left-auto max-[1024px]:!right-auto max-[1024px]:object-cover",
        )}
      />

      <span
        className={cn(
          "absolute -bottom-5 z-20 inline-flex size-14 items-center justify-center rounded-full bg-[var(--color-action-blue)] font-[family-name:var(--font-heading)] text-4xl font-bold leading-none text-white",
          "tablet:bottom-auto tablet:top-1/2 tablet:size-14 tablet:-translate-y-1/2 tablet:text-4xl",
          "laptop:size-15 laptop:text-[38px]",
          "desktop:size-16 desktop:text-[40px]",

          imageOnLeft ? "right-4 tablet:-left-5" : "right-4 tablet:-right-5",

          // 768px - 1024px + Mobile
          "max-[1024px]:!right-4 max-[1024px]:!bottom-3 max-[1024px]:!top-auto max-[1024px]:!left-auto max-[1024px]:!translate-y-0",
        )}
        aria-label={`Solution ${index}`}
      >
        {index}
      </span>
    </motion.article>
  );
}

export const IndustryCard = memo(IndustryCardComponent);
