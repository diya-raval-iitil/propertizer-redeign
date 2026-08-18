import { memo } from "react";
import { motion } from "framer-motion";
import {
  fadeUp,
  scrollRevealProps,
  staggerContainer,
  staggerItem,
} from "@/animations";
import { Container } from "@/components/ui/Container";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buyersPropertyContent } from "@/content";
import { Button } from "@/components/ui";

type BuyersPropertyProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  buttonLabel?: string;
  buttonHref?: string;
  backgroundColor?: string;
  features?: readonly {
    id: string;
    title: string;
    description: string;
  }[];
};

function BuyersPropertyComponent({
  eyebrow = buyersPropertyContent.eyebrow,
  title = buyersPropertyContent.title,
  description = buyersPropertyContent.description,
  buttonLabel,
  buttonHref,
  backgroundColor = "var(--color-white)",
  features = buyersPropertyContent.features,
}: BuyersPropertyProps) {
  const showButton = Boolean(buttonLabel && buttonHref);

  const featureCount = features.length;

  const isDarkBackground = backgroundColor === "var(--color-primary-navy)";

  const desktopGridClass =
    featureCount <= 1
      ? "desktop:grid-cols-1"
      : featureCount === 2
        ? "desktop:grid-cols-2"
        : featureCount === 3
          ? "desktop:grid-cols-3"
          : featureCount === 4
            ? "desktop:grid-cols-4"
            : "desktop:grid-cols-4";
  return (
    <section
      id="property_type"
      className="py-10"
      style={{ backgroundColor }}
      aria-labelledby="feature-overview-heading"
    >
      <Container className="flex flex-col gap-16">
        <motion.div variants={fadeUp} {...scrollRevealProps}>
          <SectionHeading
            titleId="feature-overview-heading"
            eyebrow={eyebrow}
            title={title}
            description={showButton ? undefined : description}
            button={
              showButton ? (
                <Button
                  variant="primary"
                  size="md"
                  href={buttonHref}
                  className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[12px] border border-white/25 bg-[#0766e8]  text-[16px] font-medium text-white shadow-lg transition-colors hover:bg-[#005bd1] sm:w-auto"
                >
                  {buttonLabel}
                </Button>
              ) : undefined
            }
            tone={isDarkBackground ? "dark" : "light"}
          />
        </motion.div>

        <motion.ul
          className={`grid list-none grid-cols-1 gap-4 tablet:grid-cols-2 ${desktopGridClass}`}
          variants={staggerContainer}
          {...scrollRevealProps}
        >
          {features.map((feature) => (
            <motion.li
              key={feature.id}
              className="h-full min-h-0"
              variants={staggerItem}
            >
              <FeatureCard
                title={feature.title}
                description={feature.description}
                className={
                  isDarkBackground ? "border-[#18396D] bg-[#0B2858]" : undefined
                }
                titleClassName={isDarkBackground ? "text-white!" : undefined}
                descripitonClassName={
                  isDarkBackground ? "text-white/80" : undefined
                }
              />
            </motion.li>
          ))}
        </motion.ul>
      </Container>
    </section>
  );
}

export const BuyersProperty = memo(BuyersPropertyComponent);
