import { memo } from "react";
import { motion } from "framer-motion";
import { fadeUp, scrollRevealProps, staggerContainer, staggerItem } from "@/animations";
import { Container } from "@/components/ui/Container";
import { DarkSection } from "@/components/ui/DarkSection";
import { MetricCard } from "@/components/ui/MetricCard";
import { impactMetricsContent } from "@/content";

function ImpactMetricsComponent() {
  return (
    <DarkSection aria-label="Propertizor impact metrics">
      <Container>
        <motion.div variants={fadeUp} {...scrollRevealProps} className="px-36">
          <motion.ul
            className="grid list-none grid-cols-1 gap-12 tablet:grid-cols-2 desktop:grid-cols-4 desktop:gap-12"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.35 }}
          >
            {impactMetricsContent.metrics.map((metric) => (
              <motion.li key={metric.id} variants={staggerItem}>
                <MetricCard
                  value={metric.value}
                  suffix={metric.suffix}
                  label={metric.label}
                />
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>
      </Container>
    </DarkSection>
  );
}

export const ImpactMetrics = memo(ImpactMetricsComponent);
