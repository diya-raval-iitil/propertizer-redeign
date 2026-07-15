import { memo } from "react";
import { motion } from "framer-motion";
import { fadeUp, scrollRevealProps, staggerContainer, staggerItem } from "@/animations";
import { Container } from "@/components/ui/Container";
import { FooterColumn } from "@/components/ui/FooterColumn";
import { footerContent } from "@/content";
import { FooterBottom } from "@/components/sections/Footer/FooterBottom";

function FooterComponent() {
  return (
    <motion.footer
      className="bg-[var(--color-primary-navy)] pt-10"
      aria-label="Site footer"
      variants={fadeUp}
      {...scrollRevealProps}
    >
      <Container>
        <motion.div
          className="grid grid-cols-1 gap-10 py-12 tablet:grid-cols-2 desktop:grid-cols-3 desktop:gap-12"
          variants={staggerContainer}
          {...scrollRevealProps}
        >
          <motion.div
            className="flex min-w-0 flex-col gap-[23px] desktop:max-w-[320px]"
            variants={staggerItem}
          >
            <p className="font-[family-name:var(--font-heading)] text-2xl font-bold leading-[33.6px] tracking-normal text-[var(--color-white)]">
              {footerContent.brand.name}
            </p>
            <p className="text-white">A <span className="font-bold">YAKA</span> Brand</p>
            <p className="max-w-[282px] font-[family-name:var(--font-body)] text-sm font-normal leading-[22.75px] text-[rgba(255,255,255,0.8)]">
              {footerContent.brand.description}
            </p>
          </motion.div>

          <motion.div variants={staggerItem}>
            <FooterColumn
              title={footerContent.product.title}
              links={footerContent.product.links}
            />
          </motion.div>

          <motion.div variants={staggerItem}>
            <FooterColumn
              title={footerContent.company.title}
              links={footerContent.company.links}
            />
          </motion.div>
        </motion.div>

        <FooterBottom />
      </Container>
    </motion.footer>
  );
}

export const Footer = memo(FooterComponent);
