import { memo } from "react";
import { motion } from "framer-motion";
import { fadeUp, scrollRevealProps, staggerContainer, staggerItem } from "@/animations";
import { Container } from "@/components/ui/Container";
import { IndustryCard } from "@/components/ui/IndustryCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { industrySolutionsContent } from "@/content";
import commercialImage from "@/assets/images/industry-commercial.webp";
import industrialImage from "@/assets/images/industry-industrial.webp";
import residentialImage from "@/assets/images/industry-residential.webp";

const industryImages = {
  residential: residentialImage,
  commercial: commercialImage,
  industrial: industrialImage,
} as const;

function IndustrySolutionsComponent() {
  return (
    <section
      id="solutions"
      className="bg-[var(--color-white)] py-20"
      aria-labelledby="industry-solutions-heading"
    >
      <Container className="flex flex-col gap-16">
        <motion.div variants={fadeUp} {...scrollRevealProps}>
          <SectionHeading
            titleId="industry-solutions-heading"
            title={industrySolutionsContent.title}
          />
        </motion.div>

        <motion.ul
          className="grid list-none grid-cols-1 gap-6 tablet:grid-cols-2 desktop:grid-cols-3"
          variants={staggerContainer}
          {...scrollRevealProps}
        >
          {industrySolutionsContent.industries.map((industry) => (
            <motion.li key={industry.id} className="min-w-0" variants={staggerItem}>
              <IndustryCard
                image={industryImages[industry.id]}
                title={industry.title}
                description={industry.description}
              />
            </motion.li>
          ))}
        </motion.ul>
      </Container>
    </section>
  );
}

export const IndustrySolutions = memo(IndustrySolutionsComponent);
