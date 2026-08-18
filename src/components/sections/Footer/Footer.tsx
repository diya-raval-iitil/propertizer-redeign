import { memo } from "react";
import { motion } from "framer-motion";
import { fadeUp, scrollRevealProps, staggerContainer, staggerItem } from "@/animations";
import { Container } from "@/components/ui/Container";
import { FooterColumn } from "@/components/ui/FooterColumn";
import lightLogo from "@/assets/logos/propertizor_light_logo.png";
import { footerContent } from "@/content";
import { FooterBottom } from "@/components/sections/Footer/FooterBottom";

function FooterComponent() {
  return (
    <motion.footer
      className="bg-[var(--color-primary-navy)] pt-14 rounded-t-xl mt-4 md:mt-6 lg:mt-8"
      aria-label="Site footer"
      variants={fadeUp}
      {...scrollRevealProps}
    >
      <Container>
        <motion.div
          className="grid grid-cols-1 gap-10 tablet:grid-cols-2 desktop:grid-cols-3 desktop:gap-12 pb-8"
          variants={staggerContainer}
          {...scrollRevealProps}
        >
          <motion.div
            className="flex min-w-0 flex-col gap-2 desktop:max-w-[320px]"
            variants={staggerItem}
          >
            <a
              href="/"
            >
              <img
                src={lightLogo}
                alt="Propertizor logo"
                decoding="async"
                className="h-auto w-[160px] object-contain"
              />
            </a>

            <p className="text-[#FDFDFD]">A <span className="font-bold">YAKA</span> Brand</p>
            <p className="max-w-[282px] font-[family-name:var(--font-body)] font-normal leading-[22.75px] text-[#FDFDFD]">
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
