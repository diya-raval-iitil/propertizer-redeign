import { memo } from "react";
import { motion } from "framer-motion";
import { fadeUp, mediaReveal, scrollRevealProps } from "@/animations";
import { Container } from "@/components/ui/Container";
import { dashboardShowcaseContent } from "@/content";
import showcaseImage from "@/assets/images/buyers-sellers-agents.svg";
import { SectionHeading } from "@/components/ui";

function DashboardShowcaseComponent() {
  return (
    <section
      id="why-propertizor"
      aria-labelledby="dashboard-showcase-heading"
      className="bg-white py-14 tablet:py-20 laptop:py-[120px]"
    >
      <Container>
        <div className="flex flex-col gap-12 laptop:gap-16">
          <motion.div variants={fadeUp} {...scrollRevealProps}>
            <SectionHeading
              titleId="dashboard-showcase-heading"
              title={dashboardShowcaseContent.title}
              description={dashboardShowcaseContent.description}
            />
          </motion.div>

          <motion.div variants={mediaReveal} {...scrollRevealProps}>
            <img
              src={showcaseImage}
              alt="Real-estate professionals reviewing documents beside scale building models"
              loading="lazy"
              decoding="async"
              className="aspect-[2.98/1] w-full rounded-[16px] object-cover"
            />
          </motion.div>

          <div className="grid gap-5 tablet:grid-cols-3 tablet:gap-7">
            {dashboardShowcaseContent.stats.map((stat) => (
              <motion.article
                key={stat.label}
                className="min-h-[195px] rounded-[14px] border border-[#dedfe2] bg-[#f6f6f7] px-5 py-7 tablet:px-5"
                variants={fadeUp}
                {...scrollRevealProps}
              >
                <p className="font-[family-name:var(--font-heading)] text-[clamp(2.3rem,3vw,3.2rem)] font-medium leading-none tracking-[-0.055em] text-[#242424]">
                  {stat.value}
                </p>
                <h3 className="mt-7 font-[family-name:var(--font-heading)] text-base font-medium leading-6 text-[#2a2a2a]">
                  {stat.label}
                </h3>
                <p className="mt-2 font-[family-name:var(--font-body)] text-sm leading-[1.65] text-[#737373]">
                  {stat.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

export const DashboardShowcase = memo(DashboardShowcaseComponent);
