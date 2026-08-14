import { memo } from "react";
import { motion } from "framer-motion";
import { 
  ChartNoAxesCombined,
  ClipboardList,
  ShieldCheck, 
  UsersRound,
} from "lucide-react";
import { fadeUp, scrollRevealProps, staggerContainer, staggerItem } from "@/animations";
import { Container } from "@/components/ui/Container";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { featureOverviewContent } from "@/content";

// Map Lucide components natively to feature IDs
const featureIcons = {
  maintenance: ShieldCheck,
  compliance: ChartNoAxesCombined,
  ownership: UsersRound,
  control: ClipboardList,
} as const;

function FeatureOverviewComponent() {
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
            eyebrow={featureOverviewContent.eyebrow}
            title={featureOverviewContent.title}
            description={featureOverviewContent.description}
          />
        </motion.div>

        <motion.ul
          className="grid list-none grid-cols-1 gap-4 tablet:grid-cols-2 desktop:grid-cols-4"
          variants={staggerContainer}
          {...scrollRevealProps}
        >
          {featureOverviewContent.features.map((feature) => {
            // Grab the corresponding Lucide React Component
            const IconComponent = featureIcons[feature.id as keyof typeof featureIcons];

            return (
              <motion.li key={feature.id} className="min-h-0 h-full" variants={staggerItem}>
                <FeatureCard
                  iconTone={feature.iconTone}
                  title={feature.title}
                  description={feature.description}
                  icon={
                    <IconComponent 
                      className="h-6 w-6 shrink-0" 
                      strokeWidth={1.75}
                      aria-hidden 
                    />
                  }
                />
              </motion.li>
            );
          })}
        </motion.ul>
      </Container>
    </section>
  );
}

export const FeatureOverview = memo(FeatureOverviewComponent);
