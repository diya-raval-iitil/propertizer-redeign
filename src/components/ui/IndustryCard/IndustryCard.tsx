import { memo } from "react";
import { motion } from "framer-motion";
import { cardHover } from "@/animations";
import { cn } from "@/lib/cn";

type IndustryCardProps = {
  image: string;
  title: string;
  description: string;
  className?: string;
};

function IndustryCardComponent({
  image,
  title,
  description,
  className,
}: IndustryCardProps) {
  return (
    <motion.article
      className={cn(
        // transform-gpu pushes the layout layer rendering to the GPU for perfect frame rates.
        // [transform-style:preserve-3d] & [backface-visibility:hidden] stops text/edges from blurring or shaking on scaling.
        "relative h-[400px] min-w-0 flex-1 overflow-hidden rounded-[var(--radius-sm)] bg-[#eceef0] transform-gpu [transform-style:preserve-3d] [backface-visibility:hidden] will-change-transform",
        className,
      )}
      variants={cardHover}
      initial="rest"
      animate="rest"
      whileHover="hover"
    >
      <img
        src={image}
        alt={`${title} property solutions`}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 size-full scale-[1.04] object-cover transform-gpu [backface-visibility:hidden]"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[var(--color-primary-navy)] to-[rgba(0,24,66,0)] opacity-80"
        aria-hidden
      />
      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-8 [transform:translateZ(0px)]">
        {/* Adjusted to text-xl, font-bold, and forced color-white */}
        <p className="font-[family-name:var(--font-heading)] text-xl font-bold leading-7 text-[var(--color-white)]">
          {title}
        </p>
        <p className="font-[family-name:var(--font-body)] text-sm font-normal leading-5 text-[rgba(255,255,255,0.8)]">
          {description}
        </p>
      </div>
    </motion.article>
  );
}

export const IndustryCard = memo(IndustryCardComponent);