import { memo } from "react";
import { motion } from "framer-motion";
import { fadeLeft, fadeRight, scrollRevealProps } from "@/animations";
import { ComplianceItem } from "@/components/ui/ComplianceItem";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SecurityPanel } from "@/components/ui/SecurityPanel";
import { complianceContent } from "@/content";
import alertsIcon from "@/assets/icons/compliance-alerts.svg";
import auditIcon from "@/assets/icons/compliance-audit.svg";
import encryptionIcon from "@/assets/icons/compliance-encryption.svg";
import storageIcon from "@/assets/icons/compliance-storage.svg";
import securityImage from "@/assets/images/security-illustration.webp";

const complianceIcons = {
  storage: storageIcon,
  alerts: alertsIcon,
  audit: auditIcon,
  encryption: encryptionIcon,
} as const;

function ComplianceFocusComponent() {
  return (
    <section
      className="bg-[var(--color-white)] py-20"
      aria-labelledby="compliance-heading"
    >
      <Container>
        <div className="flex flex-col items-center gap-16 laptop:flex-row laptop:items-center laptop:gap-16">
          <motion.div
            className="flex w-full min-w-0 flex-1 flex-col gap-[15px]"
            variants={fadeLeft}
            {...scrollRevealProps}
          >
            <SectionHeading
              titleId="compliance-heading"
              title={complianceContent.title}
              description={complianceContent.description}
              descriptionClassName="text-lg leading-[1.6]"
            />

            <ul className="grid list-none grid-cols-1 gap-4 pt-[17px] tablet:grid-cols-2">
              {complianceContent.items.map((item) => (
                <li key={item.id}>
                  <ComplianceItem
                    title={item.title}
                    icon={
                      <img
                        src={complianceIcons[item.id]}
                        alt=""
                        className="size-full max-h-[22px] max-w-[22px] object-contain"
                        aria-hidden
                      />
                    }
                  />
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            className="w-full min-w-0 flex-1"
            variants={fadeRight}
            {...scrollRevealProps}
          >
            <SecurityPanel
              image={securityImage}
              alt={complianceContent.illustrationAlt}
            />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

export const ComplianceFocus = memo(ComplianceFocusComponent);
