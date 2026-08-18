import { memo } from "react";
import { motion } from "framer-motion";

import { buttonHover, fadeUp, scrollRevealProps } from "@/animations";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui";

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
                "text-[24px] font-normal leading-[1.2]",
                "tracking-[-0.02em]",
                "text-[var(--color-dark-gray)]",
                "tablet:text-[26px]",
                "desktop:text-[38px]",
                "max-[767px]:text-[24px]",
              )}
            >
              {title}
            </h2>

            <p
              className={cn(
                "mt-4",
                "font-[family-name:var(--font-body)]",
                "text-lg leading-[1.6]",
                "text-[var(--color-body)]",
                "tablet:text-base",
                "max-[767px]:text-[15px]",
              )}
            >
              {description}
            </p>

            <motion.div initial="rest" animate="rest" variants={buttonHover}>
              <Button
                variant="primary"
                size="md"
                href={href}
                className="mt-7 inline-flex min-h-[44px] w-full items-center justify-center rounded-[7px] bg-[#0056D5] text-[15px] font-medium text-white shadow-lg transition-colors hover:bg-[#005bd1] sm:w-auto"
              >
                {buttonLabel}
              </Button>
            </motion.div>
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