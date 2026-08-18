import { motion } from "framer-motion";
import { memo } from "react";

import {
  fadeUp,
  scrollRevealProps,
  staggerContainer,
  staggerItem,
} from "@/animations";
import { Container } from "@/components/ui/Container";
import { RoleCard } from "@/components/ui/RoleCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";
import { Button } from "../Button";

export type ContentSplitSectionItem = {
  readonly id: string;
  readonly eyebrow?: string;
  readonly title: string;
  readonly description?: string;
  readonly featured?: boolean;
  readonly backgroundColor?: string;
};

type ContentSplitSectionProps = {
  title: string;
  titleId: string;
  eyebrow?: string;

  items: readonly ContentSplitSectionItem[];

  image: string;
  imageAlt: string;

  variant?: "default" | "dark";

  cta?: {
    readonly label: string;
    readonly href: string;
  };

  sectionClassName?: string;
  containerClassName?: string;
  imageClassName?: string;
  imageWrapperClassName?: string;
  cardListClassName?: string;
};

function ContentSplitSectionComponent({
  title,
  titleId,
  eyebrow,
  items,
  image,
  imageAlt,
  variant = "default",
  cta,
  sectionClassName,
  containerClassName,
  imageClassName,
  imageWrapperClassName,
  cardListClassName,
}: ContentSplitSectionProps) {
  const isDark = variant === "dark";

  const regularItems = items.filter((item) => !item.featured);
  const featuredItems = items.filter((item) => item.featured);

  return (
    <section
      className={cn(
        "py-10",
        isDark ? "bg-[var(--color-primary-navy)]" : "bg-[var(--color-white)]",
        sectionClassName,
      )}
      aria-labelledby={titleId}
    >
      <Container className={cn("flex flex-col gap-8", containerClassName)}>
        {/* Heading */}
        <motion.div
          className="flex w-full items-start justify-between gap-6"
          variants={fadeUp}
          {...scrollRevealProps}
        >
          <div className="max-w-[520px]">
            <SectionHeading
              titleId={titleId}
              title={title}
              eyebrow={eyebrow}
              tone={isDark ? "dark" : "light"}
            />
          </div>

          {cta && (
            // <a
            //   href={cta.href}
            //   className={cn(
            //     "shrink-0 rounded-[6px] px-5 py-3 font-[family-name:var(--font-body)] text-xs font-medium transition-opacity hover:opacity-90",
            //     isDark
            //       ? "bg-[#0066E8] text-white"
            //       : "bg-[var(--color-primary-blue)] text-white",
            //   )}
            // >
            //   {cta.label}
            // </a>
            <Button
                                                      variant="primary"
                                                      size="md"
                                                      href={cta.href}
                                                      className={cn("inline-flex min-h-[44px] w-full items-center justify-center rounded-[12px] border border-white/25 bg-[#0766e8]  text-[16px] font-medium text-white shadow-lg transition-colors hover:bg-[#005bd1] sm:w-auto",
                                                        isDark
                  ? "bg-[#0066E8] text-white"
                  : "bg-[var(--color-primary-blue)] text-white",)}
                                                    >
                                                      {cta.label}
                                                    </Button>
          )}
        </motion.div>

        {/* Cards + Image */}
        <div className="grid grid-cols-1 items-center gap-6 desktop:grid-cols-2">
          <motion.ul
            className={cn("flex list-none flex-col gap-4", cardListClassName)}
            variants={staggerContainer}
            {...scrollRevealProps}
          >
            {regularItems.map((item) => (
              <motion.li key={item.id} variants={staggerItem}>
                <RoleCard
                  eyebrow={item.eyebrow}
                  title={item.title}
                  description={item.description}
                  variant={variant}
                  backgroundColor={item.backgroundColor}
                />
              </motion.li>
            ))}
          </motion.ul>

          {/* Image */}
          <motion.div
            className={cn(
              "block overflow-hidden rounded-[var(--radius-sm)]",
              imageWrapperClassName,
            )}
            variants={fadeUp}
            {...scrollRevealProps}
          >
            <img
              src={image}
              alt={imageAlt}
              loading="lazy"
              decoding="async"
              className={cn(
                "mx-auto h-auto w-full object-contain",
                "max-[1024px]:w-[60%]",
                imageClassName,
              )}
            />
          </motion.div>

          {/* Featured / Full-width card */}
          {featuredItems.map((item) => (
            <motion.div
              key={item.id}
              className="desktop:col-span-2"
              variants={staggerItem}
              {...scrollRevealProps}
            >
              <RoleCard
                title={item.title}
                description={item.description}
                variant={variant}
                backgroundColor={item.backgroundColor}
              />
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export const ContentSplitSection = memo(ContentSplitSectionComponent);
