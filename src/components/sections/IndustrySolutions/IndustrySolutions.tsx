import { memo } from "react";
import { motion } from "framer-motion";
import {
  fadeUp,
  scrollRevealProps,
  staggerContainer,
  staggerItem,
} from "@/animations";
import { Container } from "@/components/ui/Container";
import { IndustryCard } from "@/components/ui/IndustryCard";
import { industrySolutionsContent } from "@/content";
import commercialImage from "@/assets/images/industry-commercial.webp";
import industrialImage from "@/assets/images/industry-industrial.webp";
import residentialImage from "@/assets/images/industry-residential.webp";
import { SectionHeading } from "@/components/ui";

const industryImages = {
  residential: residentialImage,
  commercial: commercialImage,
  industrial: industrialImage,
} as const;

function IndustrySolutionsComponent() {
  return (
    <section
      id="solutions"
      className="bg-[var(--color-primary-navy)] py-14 tablet:py-20 laptop:py-[100px]"
      aria-labelledby="industry-solutions-heading"
    >
      <Container className="flex max-w-[930px] flex-col gap-12 laptop:gap-14">
        <motion.div
          className="grid gap-6 tablet:grid-cols-2 tablet:items-end tablet:gap-12"
          variants={fadeUp}
          {...scrollRevealProps}
        >
          <p className="mb-5 font-[family-name:var(--font-navigation)] text-xs font-bold tracking-[0.075rem] text-[var(--color-mint)]">
            SOLUTIONS
          </p>
        </motion.div>
        <motion.div variants={fadeUp} {...scrollRevealProps}>
          <SectionHeading
            titleId="dashboard-showcase-heading"
            title={industrySolutionsContent.title}
            description={industrySolutionsContent.description}
            titleClassName="text-white!"
            descriptionClassName="text-white"
          />
        </motion.div>

        <motion.ul
          className="flex list-none flex-col gap-12 tablet:gap-[72px]"
          variants={staggerContainer}
          {...scrollRevealProps}
        >
          {industrySolutionsContent.industries.map((industry, index) => (
            <motion.li
              key={industry.id}
              className="min-w-0"
              variants={staggerItem}
            >
              <IndustryCard
                image={industryImages[industry.id]}
                title={industry.title}
                description={industry.description}
                index={index + 1}
              />
            </motion.li>
          ))}
        </motion.ul>
      </Container>
    </section>
  );
}

export const IndustrySolutions = memo(IndustrySolutionsComponent);
