import { memo } from "react";
import { motion } from "framer-motion";
import { fadeUp, scrollRevealProps, staggerContainer, staggerItem } from "@/animations";
import { Container } from "@/components/ui/Container";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { featureOverviewContent } from "@/content";
import complianceIcon from "@/assets/icons/feature-compliance.svg";
import controlIcon from "@/assets/icons/feature-control.svg";
import maintenanceIcon from "@/assets/icons/feature-maintenance.svg";
import ownershipIcon from "@/assets/icons/feature-ownership.svg";

const featureIcons = {
  maintenance: maintenanceIcon,
  compliance: complianceIcon,
  ownership: ownershipIcon,
  control: controlIcon,
} as const;

function FeatureOverviewComponent() {
  return (
    <section
      id="features"
      className="bg-[var(--color-white)] py-20"
      aria-labelledby="feature-overview-heading"
    >
      <Container className="flex flex-col gap-16">
        <motion.div variants={fadeUp} {...scrollRevealProps}>
          <SectionHeading
            titleId="feature-overview-heading"
            title={featureOverviewContent.title}
            description={featureOverviewContent.description}
          />
        </motion.div>

        <motion.ul
          className="grid list-none grid-cols-1 gap-6 tablet:grid-cols-2 desktop:grid-cols-4"
          variants={staggerContainer}
          {...scrollRevealProps}
        >
          {featureOverviewContent.features.map((feature) => (
            <motion.li key={feature.id} className="min-h-0 h-full" variants={staggerItem}>
              <FeatureCard
                iconTone={feature.iconTone}
                title={feature.title}
                description={feature.description}
                icon={
                  <img
                    src={featureIcons[feature.id]}
                    alt=""
                    className="h-auto max-h-5 w-auto max-w-[22px]"
                    aria-hidden
                  />
                }
              />
            </motion.li>
          ))}
        </motion.ul>
      </Container>
    </section>
  );
}

export const FeatureOverview = memo(FeatureOverviewComponent);
