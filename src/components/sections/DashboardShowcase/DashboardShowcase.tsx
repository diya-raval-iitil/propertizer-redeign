import { memo } from "react";
import { motion } from "framer-motion";
import {
  fadeUp,
  glowFade,
  mediaReveal,
  scrollRevealProps,
  staggerContainer,
} from "@/animations";
import { ChecklistItem } from "@/components/ui/ChecklistItem";
import { Container } from "@/components/ui/Container";
import { DarkSection } from "@/components/ui/DarkSection";
import { dashboardShowcaseContent } from "@/content";
import dashboardImage from "@/assets/images/dashboard.webp";

function DashboardShowcaseComponent() {
  return (
    <DarkSection
      id="why-propertizor"
      aria-labelledby="dashboard-showcase-heading"
      className="overflow-hidden"
    >
      <Container>
        <div className="flex flex-col items-center gap-[61px] laptop:flex-row laptop:items-center laptop:justify-center">
          <motion.div
            className="flex w-full max-w-[568px] flex-col gap-[15px]"
            variants={fadeUp}
            {...scrollRevealProps}
          >
            <p
                id="final-cta-heading"
                className="pt-2 font-[family-name:var(--font-heading)] text-[clamp(2rem,5vw,3rem)] font-extrabold leading-[1.2] tracking-[-0.06rem] text-[var(--color-white)]"
              >
                {dashboardShowcaseContent.title}
              </p>

              <p className="max-w-[512px] font-[family-name:var(--font-body)] text-md font-normal leading-[28.8px] text-[var(--color-soft-blue-on-navy)]">
                {dashboardShowcaseContent.description}
              </p>
            

            <motion.ul
              className="flex list-none flex-col gap-4 pt-[17px]"
              variants={staggerContainer}
              {...scrollRevealProps}
            >
              {dashboardShowcaseContent.checklist.map((item) => (
                <ChecklistItem key={item}>{item}</ChecklistItem>
              ))}
            </motion.ul>
          </motion.div>

          <motion.div
            className="relative w-full max-w-[571px] shrink-0"
            variants={mediaReveal}
            {...scrollRevealProps}
          >
            <motion.div
              className="pointer-events-none absolute bottom-[-27px] right-[-32px] size-32 rounded-full bg-[var(--color-primary-blue)] opacity-50 blur-[32px]"
              aria-hidden
              variants={glowFade}
              {...scrollRevealProps}
            />
            <motion.div
              className="pointer-events-none absolute left-[-29px] top-[-27px] size-32 rounded-full bg-[var(--color-mint-soft)] opacity-30 blur-[32px]"
              aria-hidden
              variants={glowFade}
              {...scrollRevealProps}
            />

            <div className="flex items-center justify-center">
              <div className="w-full max-w-[568px] rotate-1 overflow-hidden rounded-[var(--radius-sm)] border border-[rgba(196,198,210,0.2)] bg-[#f7f9fb] p-[25px] shadow-[var(--shadow-xl)]">
                <img
                  src={dashboardImage}
                  alt="Propertizor dashboard showing property metrics, revenue overview, and tenant list"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[518/282] w-full rounded-[var(--radius-sm)] object-cover shadow-[var(--shadow-lg)]"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </DarkSection>
  );
}

export const DashboardShowcase = memo(DashboardShowcaseComponent);
