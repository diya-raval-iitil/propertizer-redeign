import { memo } from "react";
import { motion } from "framer-motion";

import { fadeUp, scrollRevealProps } from "@/animations";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/cn";

type PropertySearchProps = {
  title: string;
  description: string;
  image: string;
  buttonLabel: string;
  href: string;
  className?: string;
};

function PropertySearchComponent({
  title,
  description,
  image,
  buttonLabel,
  href,
  className,
}: PropertySearchProps) {
  return (
    <section
      className={cn("bg-[var(--color-white)] py-10", className)}
      aria-labelledby="property-search-heading"
    >
      <Container>
        <motion.div
          className={cn(
            "flex flex-col overflow-hidden",
            "rounded-[16px]",
            "border border-[#E0E1E5]",
            "bg-[#F5F5F6]",
            "px-6 py-8",
            "gap-4",
            "tablet:flex-row tablet:items-center",
            "tablet:px-10 tablet:py-10",
            "desktop:px-16 desktop:py-12",
          )}
          variants={fadeUp}
          {...scrollRevealProps}
        >
          {/* Content */}
          <div
            className={cn(
              "flex flex-1 flex-col justify-center",
              "text-center",
              "tablet:text-left",
            )}
          >
            <h2
              id="property-search-heading"
              className={cn(
                "font-[family-name:var(--font-heading)]",
                "text-[32px] font-normal leading-[1.2]",
                "tracking-[-0.02em]",
                "text-[#111111]",
                "tablet:text-[36px]",
                "desktop:text-[40px]",
              )}
            >
              {title}
            </h2>

            <p
              className={cn(
                "mt-4",
                "font-[family-name:var(--font-body)]",
                "text-[14px] leading-[1.6]",
                "text-[#6B6B6B]",
                "tablet:text-[15px]",
              )}
            >
              {description}
            </p>

            <a
              href={href}
              className={cn(
                "mt-7 self-center",
                "rounded-[6px]",
                "bg-[#0054CD]",
                "px-8 py-3",
                "font-[family-name:var(--font-body)]",
                "text-[13px] font-medium",
                "text-white",
                "transition-opacity hover:opacity-90",
                "tablet:self-start",
              )}
            >
              {buttonLabel}
            </a>
          </div>

          {/* Image */}
          <div
            className={cn(
              "mt-8 flex w-full flex-1 items-center justify-center",
              "tablet:mt-0",
            )}
          >
            <img
              src={image}
              alt=""
              loading="lazy"
              decoding="async"
              className="h-auto w-full object-contain"
            />
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

export const PropertySearch = memo(PropertySearchComponent);