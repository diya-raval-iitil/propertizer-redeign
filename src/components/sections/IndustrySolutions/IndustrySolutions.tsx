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
import residentialImage from "@/assets/images/home-solution-1.svg";
import commercialImage from "@/assets/images/home-solution-2.svg";
import industrialImage from "@/assets/images/home-solution-3.svg";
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
        <motion.div variants={fadeUp} {...scrollRevealProps}>
          <SectionHeading
            titleId="dashboard-showcase-heading"
            eyebrow={industrySolutionsContent.eyebrow}
            title={industrySolutionsContent.title}
            description={industrySolutionsContent.description}
            titleClassName="text-white!"
            descriptionClassName="text-white"
            tone="dark"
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
