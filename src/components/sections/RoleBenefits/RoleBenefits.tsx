import { memo } from "react";
import { motion } from "framer-motion";
import {
  fadeUp,
  scrollRevealProps,
  staggerContainer,
  staggerItem,
} from "@/animations";
import { Container } from "@/components/ui/Container";
import { RoleCard } from "@/components/ui/RoleCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { roleBenefitsContent } from "@/content";
import realEstate from "@/assets/images/real-estate-deal.svg";

function RoleBenefitsComponent() {
  return (
    <section
      className="bg-[var(--color-white)] py-10"
      aria-labelledby="role-benefits-heading"
    >
      <Container className="flex flex-col gap-10">
        <motion.div className="w-full" variants={fadeUp} {...scrollRevealProps}>
          <SectionHeading
            titleId="role-benefits-heading"
            title={roleBenefitsContent.title}
          />
        </motion.div>

        {/* Two-column: cards left, image right */}
        <div className="grid grid-cols-1 items-center gap-8 desktop:grid-cols-2">
          {/* Left — stacked role cards */}
          <motion.ul
            className="flex list-none flex-col gap-4"
            variants={staggerContainer}
            {...scrollRevealProps}
          >
            {roleBenefitsContent.roles.map((role) => (
              <motion.li key={role.id} variants={staggerItem}>
                <RoleCard title={role.title} description={role.description} />
              </motion.li>
            ))}
          </motion.ul>

          {/* Right — hero image */}
          <motion.div
            className="overflow-hidden rounded-[var(--radius-sm)] block"
            variants={fadeUp}
            {...scrollRevealProps}
          >
            <img
              src={realEstate}
              alt="Real estate professional holding a property model"
              className="mx-auto h-auto max-h-[260px] tablet:max-h-[380px] desktop:max-h-[520px]"
            />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

export const RoleBenefits = memo(RoleBenefitsComponent);
