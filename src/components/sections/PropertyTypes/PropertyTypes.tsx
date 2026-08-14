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
import { propertyTypesContent } from "@/content";

import apartmentsImage from "@/assets/images/property-1.svg";
import villasImage from "@/assets/images/property-2.svg";
import independentHousesImage from "@/assets/images/property-3.svg";
import residentialCommunitiesImage from "@/assets/images/property-4.svg";
import { PropertyCategoryCard } from "@/components/ui/PropertyCategoryCard";

const propertyTypeImages = {
  apartments: apartmentsImage,
  villas: villasImage,
  independentHouses: independentHousesImage,
  residentialCommunities: residentialCommunitiesImage,
} as const;

function PropertyTypesComponent() {
  return (
    <section
      id="property-types"
      className="py-14 tablet:py-20 laptop:py-[100px]"
      aria-labelledby="property-types-heading"
    >
      <Container className="flex w-full flex-col gap-10 tablet:gap-12 laptop:gap-14">
        {/* Section heading */}
        <motion.div variants={fadeUp} {...scrollRevealProps}>
          <SectionHeading
            titleId="property-types-heading"
            eyebrow={propertyTypesContent.eyebrow}
            title={propertyTypesContent.title}
            description={propertyTypesContent.description}
          />
        </motion.div>

        {/* Property categories */}
        <motion.ul
          className="grid list-none grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          variants={staggerContainer}
          {...scrollRevealProps}
        >
          {propertyTypesContent.propertyTypes.map((propertyType) => (
            <motion.li
              key={propertyType.id}
              className="min-w-0"
              variants={staggerItem}
            >
              <PropertyCategoryCard
                image={propertyTypeImages[propertyType.id]}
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
