import { memo } from "react";
import { motion } from "framer-motion";

import { cardHover } from "@/animations";
import { cn } from "@/lib/cn";

export type PropertyCategoryCardProps = {
  image: string;
  title: string;
  description?: string;
  className?: string;
};

function PropertyCategoryCardComponent({
  image,
  title,
  description,
  className,
}: PropertyCategoryCardProps) {
  return (
    <motion.article
      className={cn(
        "group relative w-full overflow-hidden rounded-[14px]",
        className,
      )}
      variants={cardHover}
      initial="rest"
      whileHover="hover"
    >
      {/* Image */}
      <div className="aspect-[7/8] w-full overflow-hidden">
        <img
          src={image}
          alt={title}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>

      {/* Bottom gradient */}
      <div
        className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-slate-700/85 via-slate-600/40 to-transparent"
        aria-hidden
      />

      {/* Content */}
      <div className="absolute inset-x-0 bottom-0 px-4 pb-5 pt-4 sm:px-5 sm:pb-6">
        <h3 className="font-[family-name:var(--font-body)] text-base font-semibold text-[var(--color-white)]! sm:text-lg">
          {title}
        </h3>

        {description && (
          <p className="mt-1 line-clamp-2 font-[family-name:var(--font-body)] text-[11px] leading-4 text-white/85 sm:text-xs">
            {description}
          </p>
        )}
      </div>
    </motion.article>
  );
}

export const PropertyCategoryCard = memo(PropertyCategoryCardComponent);
