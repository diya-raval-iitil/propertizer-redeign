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
            : "desktop:grid-cols-5";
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
                <a
                  href={buttonHref}
                  className="inline-flex items-center justify-center rounded-lg bg-[var(--color-primary-navy)] px-5 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
                >
                  {buttonLabel}
                </a>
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
