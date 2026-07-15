import { memo } from "react";
import { motion } from "framer-motion";
import { Home, Briefcase, Handshake } from "lucide-react";
import { fadeUp, scrollRevealProps, staggerContainer, staggerItem } from "@/animations";
import { Container } from "@/components/ui/Container";
import { RoleCard } from "@/components/ui/RoleCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { roleBenefitsContent } from "@/content";

// Map Lucide components directly to your role IDs
const roleIcons = {
  owners: Home,
  managers: Briefcase,
  agents: Handshake,
} as const;

function RoleBenefitsComponent() {
  return (
    <section
      className="bg-[var(--color-white)] pb-20 pt-[79px]"
      aria-labelledby="role-benefits-heading"
    >
      <Container className="flex flex-col items-center gap-16">
        <motion.div
          className="w-full"
          variants={fadeUp}
          {...scrollRevealProps}
        >
          <SectionHeading
            titleId="role-benefits-heading"
            title={roleBenefitsContent.title}
          />
        </motion.div>

        <motion.ul
          className="grid w-full list-none grid-cols-1 items-stretch gap-6 tablet:grid-cols-2 desktop:grid-cols-3 desktop:items-center desktop:gap-8"
          variants={staggerContainer}
          {...scrollRevealProps}
        >
          {roleBenefitsContent.roles.map((role) => {
            // Grab the corresponding Lucide React Component
            const IconComponent = roleIcons[role.id as keyof typeof roleIcons];

            return (
              <motion.li
                key={role.id}
                className="min-h-0 h-full"
                variants={staggerItem}
              >
                <RoleCard
                  featured={role.featured}
                  iconTone={role.iconTone}
                  title={role.title}
                  description={role.description}
                  href={role.href}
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

export const RoleBenefits = memo(RoleBenefitsComponent);