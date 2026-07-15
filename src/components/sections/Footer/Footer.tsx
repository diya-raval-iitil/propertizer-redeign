import { memo } from "react";
import { motion } from "framer-motion";
import { fadeUp, scrollRevealProps } from "@/animations";
import { Container } from "@/components/ui/Container";
import { FooterColumn } from "@/components/ui/FooterColumn";
import { NewsletterForm } from "@/components/ui/NewsletterForm";
import { footerContent } from "@/content";
import { FooterBottom } from "@/components/sections/Footer/FooterBottom";
import { FooterSocial } from "@/components/sections/Footer/FooterSocial";

function FooterComponent() {
  return (
    <motion.footer
      className="bg-[var(--color-primary-navy)] pt-20"
      aria-label="Site footer"
      variants={fadeUp}
      {...scrollRevealProps}
    >
      <Container>
        <div className="grid grid-cols-1 gap-10 py-12 tablet:grid-cols-2 desktop:grid-cols-4 desktop:gap-6">
          <div className="flex min-w-0 flex-col gap-[23px]">
            <p className="font-[family-name:var(--font-heading)] text-2xl font-bold leading-[1.4] text-[var(--color-white)]">
              {footerContent.brand.name}
            </p>
            <p className="max-w-[282px] font-[family-name:var(--font-body)] text-sm font-normal leading-[1.625] text-[rgba(255,255,255,0.8)]">
              {footerContent.brand.description}
            </p>
            <FooterSocial />
          </div>

          <FooterColumn
            title={footerContent.product.title}
            links={footerContent.product.links}
          />

          <FooterColumn
            title={footerContent.company.title}
            links={footerContent.company.links}
          />

          <div className="flex min-w-0 flex-1 flex-col gap-4">
            <h4 className="font-[family-name:var(--font-navigation)] text-xs font-bold leading-3 tracking-[0.0375rem] text-[var(--color-white)]">
              {footerContent.newsletter.title}
            </h4>
            <p className="pt-2 font-[family-name:var(--font-body)] text-sm font-normal leading-5 text-[rgba(255,255,255,0.8)]">
              {footerContent.newsletter.description}
            </p>
            <NewsletterForm placeholder={footerContent.newsletter.placeholder} />
          </div>
        </div>

        <FooterBottom />
      </Container>
    </motion.footer>
  );
}

export const Footer = memo(FooterComponent);
