import { memo } from "react";
import { motion } from "framer-motion";
import { fadeUp, scrollRevealProps } from "@/animations";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { Container } from "@/components/ui/Container";
import { complianceContent } from "@/content";
import { 
  ChartNoAxesCombined,
  ClipboardList,
  ShieldCheck, 
  UsersRound,
} from "lucide-react";

const complianceIcons = {
  storage: ChartNoAxesCombined,
  alerts: ClipboardList,
  audit: ShieldCheck,
  encryption: UsersRound,
} as const;

function ComplianceFocusComponent() {
  return (
    <section
      className="bg-[var(--color-white)] py-16"
      aria-labelledby="compliance-heading"
    >
      <Container>
        {/* Two-column heading row */}
        <div className="mb-12 flex flex-col gap-6 laptop:flex-row laptop:items-start laptop:gap-16">
          <h2
            id="compliance-heading"
            className="w-full font-[family-name:var(--font-heading)] text-[36px] font-normal leading-[1.2] tracking-[-0.02em] text-[#111111] laptop:max-w-[340px]"
          >
            {complianceContent.title}
          </h2>
          <p className="flex-1 font-[family-name:var(--font-body)] text-lg leading-[1.6] text-[#6B6B6B]">
            {complianceContent.description}
          </p>
        </div>

        {/* Feature cards grid */}
        <motion.div
          className="grid grid-cols-1 gap-6 tablet:grid-cols-2 laptop:grid-cols-4"
          variants={fadeUp}
          {...scrollRevealProps}
        >
          {complianceContent.items.map((item) => {
            const IconComponent = complianceIcons[item.id as keyof typeof complianceIcons];
            return(
            <FeatureCard
              key={item.id}
              title={item.title}
              description={item.description}
              icon={
                    <IconComponent 
                      className="h-6 w-6 shrink-0" 
                      strokeWidth={1.75}
                      aria-hidden 
                    />
                  }
            />)}
          )}
        </motion.div>
      </Container>
    </section>
  );
}

export const ComplianceFocus = memo(ComplianceFocusComponent);
