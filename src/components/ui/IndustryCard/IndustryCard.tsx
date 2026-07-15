import { memo } from "react";
import { motion } from "framer-motion";
import { hoverLift } from "@/animations";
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
        "relative h-[400px] min-w-0 flex-1 overflow-hidden rounded-[var(--radius-sm)] bg-[#eceef0] will-change-transform",
        className,
      )}
      variants={hoverLift}
      initial="rest"
      whileHover="hover"
    >
      <img
        src={image}
        alt={`${title} property solutions`}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 size-full scale-[1.04] object-cover"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[var(--color-primary-navy)] to-[rgba(0,24,66,0)] opacity-80"
        aria-hidden
      />
      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-8">
        <h3 className="font-[family-name:var(--font-heading)] text-base font-normal leading-6 text-[var(--color-white)]">
          {title}
        </h3>
        <p className="font-[family-name:var(--font-body)] text-sm font-normal leading-5 text-[rgba(255,255,255,0.8)]">
          {description}
        </p>
      </div>
    </motion.article>
  );
}

export const IndustryCard = memo(IndustryCardComponent);
