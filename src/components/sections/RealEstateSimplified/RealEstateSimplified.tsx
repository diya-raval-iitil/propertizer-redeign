import { memo } from "react";
import { motion } from "framer-motion";
import { fadeUp, scrollRevealProps } from "@/animations";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { realEstateSimplifiedContent } from "@/content";

function RealEstateSimplifiedComponent() {
  const { card } = realEstateSimplifiedContent;

  return (
    <section
      id="our_story"
      className="bg-[var(--color-white)] py-10"
      aria-labelledby="our-story-heading"
    >
      <Container className="flex flex-col gap-8">
        <motion.div variants={fadeUp} {...scrollRevealProps}>
          <SectionHeading
            titleId="our-story-heading"
            eyebrow={realEstateSimplifiedContent.eyebrow}
            title={realEstateSimplifiedContent.title}
          />
        </motion.div>

        <motion.article
          variants={fadeUp}
          {...scrollRevealProps}
          className={[
            "rounded-[12px]",
            "border border-[#E0E1E5]",
            "bg-[#F5F5F6]",
            "p-8 tablet:p-10",
          ].join(" ")}
        >
          <h3
            className={[
              "font-[family-name:var(--font-heading)]",
              "text-[22px] tablet:text-[24px]",
              "font-normal",
              "leading-[1.2]",
              "tracking-[-0.01em]",
              "text-[#111111]",
            ].join(" ")}
          >
            {card.heading}
          </h3>

          <div className="mt-4 flex flex-col gap-4">
            {card.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className={[
                  "font-[family-name:var(--font-body)]",
                  "text-[15px] tablet:text-[16px]",
                  "font-normal",
                  "leading-[26px] tablet:leading-[28px]",
                  "tracking-[-0.01em]",
                  "text-[#6B6B6B]",
                ].join(" ")}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </motion.article>
      </Container>
    </section>
  );
}

export const RealEstateSimplified = memo(RealEstateSimplifiedComponent);
