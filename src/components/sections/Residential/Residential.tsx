import { memo } from "react";
import { motion } from "framer-motion";
import { fadeUp, scrollRevealProps, staggerContainer, staggerItem } from "@/animations";
import { Container } from "@/components/ui/Container";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { residentialContent } from "@/content";

function ResidentialComponent() {
  return (
    <section
      id="property_type"
      className="bg-[var(--color-white)] py-10"
      aria-labelledby="feature-overview-heading"
    >
      <Container className="flex flex-col gap-16">
        <motion.div variants={fadeUp} {...scrollRevealProps}>
          <SectionHeading
            titleId="feature-overview-heading"
            title={residentialContent.title}
            description={residentialContent.description}
          />
        </motion.div>

        <motion.ul
          className="grid list-none grid-cols-1 gap-4 tablet:grid-cols-2 desktop:grid-cols-4"
          variants={staggerContainer}
          {...scrollRevealProps}
        >
          {residentialContent.features.map((feature) => {

            return (
              <motion.li key={feature.id} className="min-h-0 h-full" variants={staggerItem}>
                <FeatureCard
                  title={feature.title}
                  description={feature.description}
                />
              </motion.li>
            );
          })}
        </motion.ul>
      </Container>
    </section>
  );
}

export const Residential = memo(ResidentialComponent);
