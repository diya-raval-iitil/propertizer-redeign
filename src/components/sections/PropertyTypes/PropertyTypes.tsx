import { memo } from "react";
import { motion } from "framer-motion";

import {
  fadeUp,
  scrollRevealProps,
  staggerContainer,
  staggerItem,
} from "@/animations";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui";
import { PropertyCategoryCard } from "@/components/ui/PropertyCategoryCard";

export type PropertyTypeItem = {
  id: string;
  title: string;
  description: string;
};

export type PropertyTypesContent = {
  eyebrow?: string;
  title: string;
  description?: string;
  propertyTypes: readonly PropertyTypeItem[];
};

type PropertyTypesProps = {
  content: PropertyTypesContent;
  images: Record<string, string>;
  tone?: "light" | "dark";
  id?: string;
};

function PropertyTypesComponent({
  content,
  images,
  tone = "light",
  id = "property-types",
}: PropertyTypesProps) {
  const isDark = tone === "dark";

  return (
    <section
      id={id}
      className={[
        "w-full py-14 tablet:py-20 laptop:py-[100px]",
        isDark ? "bg-[var(--color-primary-navy)]" : "bg-white",
      ].join(" ")}
      aria-labelledby={`${id}-heading`}
    >
      <Container className="flex w-full flex-col gap-10 tablet:gap-12 laptop:gap-14">
        <motion.div variants={fadeUp} {...scrollRevealProps}>
          <SectionHeading
            titleId={`${id}-heading`}
            eyebrow={content.eyebrow}
            title={content.title}
            description={content.description}
            tone={tone}
          />
        </motion.div>

        <motion.ul
          className="grid list-none grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          variants={staggerContainer}
          {...scrollRevealProps}
        >
          {content.propertyTypes.map((propertyType) => (
            <motion.li
              key={propertyType.id}
              className="min-w-0"
              variants={staggerItem}
            >
              <PropertyCategoryCard
                image={images[propertyType.id]}
                title={propertyType.title}
                description={propertyType.description}
              />
            </motion.li>
          ))}
        </motion.ul>
      </Container>
    </section>
  );
}

export const PropertyTypes = memo(PropertyTypesComponent);