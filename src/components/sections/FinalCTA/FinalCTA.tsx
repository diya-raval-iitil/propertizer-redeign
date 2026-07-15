import { memo } from "react";
import { motion } from "framer-motion";
import {
  fadeLeft,
  fadeUp,
  hoverGlow,
  scrollRevealProps,
} from "@/animations";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CtaPanel } from "@/components/ui/CtaPanel";
import { finalCtaContent } from "@/content";
import ctaImage from "@/assets/images/cta-phone.webp";

function FinalCTAComponent() {
  return (
    <section
      id="contact"
      className="bg-[var(--color-white)] px-0 py-20"
      aria-labelledby="final-cta-heading"
    >
      <Container>
        <motion.div variants={fadeUp} {...scrollRevealProps}>
          <CtaPanel>
            <motion.div
              className="relative z-[1] flex w-full max-w-[576px] flex-col gap-6"
              variants={fadeUp}
              {...scrollRevealProps}
            >
              <h2
                id="final-cta-heading"
                className="pt-2 font-[family-name:var(--font-heading)] text-4xl font-extrabold leading-[1.2] tracking-[-0.06rem] text-[var(--color-white)] tablet:text-5xl"
              >
                {finalCtaContent.title}
              </h2>
              <p className="max-w-[512px] font-[family-name:var(--font-body)] text-lg font-normal leading-[1.6] text-[var(--color-soft-blue-on-navy)]">
                {finalCtaContent.body}
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <motion.div variants={hoverGlow} initial="rest" whileHover="hover">
                  <Button variant="inverse" href="#contact">
                    {finalCtaContent.primaryCta}
                  </Button>
                </motion.div>
                <motion.div variants={hoverGlow} initial="rest" whileHover="hover">
                  <Button variant="outlineOnDark" href="#contact" className="px-[34px]">
                    {finalCtaContent.secondaryCta}
                  </Button>
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              className="relative flex w-full max-w-[551px] items-center justify-center pt-8 laptop:justify-end laptop:pt-8"
              variants={fadeLeft}
              {...scrollRevealProps}
            >
              <div
                className="pointer-events-none absolute left-1/2 top-[40%] size-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--color-primary-blue)] opacity-20 blur-[60px]"
                aria-hidden
              />
              <div className="relative rotate-6 overflow-hidden rounded-[48px] border-8 border-[var(--color-primary-navy)] p-2 shadow-[var(--shadow-xl)]">
                <img
                  src={ctaImage}
                  alt={finalCtaContent.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[304/166] w-full max-w-[453px] object-cover"
                />
              </div>
            </motion.div>
          </CtaPanel>
        </motion.div>
      </Container>
    </section>
  );
}

export const FinalCTA = memo(FinalCTAComponent);
