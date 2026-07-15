import { motion } from "framer-motion";
import { fadeUp, scrollRevealProps } from "@/animations";
import { Container } from "@/components/ui/Container";
import estatePlus from "@/assets/logos/estate-plus.svg";
import fortune from "@/assets/logos/fortune.svg";
import metro from "@/assets/logos/metro.svg";
import realty from "@/assets/logos/realty.svg";

const partnerLogos = [
  { src: fortune, alt: "Fortune" },
  { src: realty, alt: "Realty" },
  { src: estatePlus, alt: "Estate+" },
  { src: metro, alt: "Metro" },
];

export function TrustBar() {
  return (
    <motion.section
      className="bg-[var(--color-white)]"
      aria-label="Partner logos"
      variants={fadeUp}
      {...scrollRevealProps}
    >
      <Container className="flex min-h-[114px] items-center justify-center border-y border-[var(--color-header-border)] py-[33px]">
        <ul className="flex w-full max-w-[900px] list-none flex-wrap items-center justify-center gap-x-12 gap-y-6 opacity-50 tablet:justify-between tablet:gap-x-8">
          {partnerLogos.map((logo) => (
            <li key={logo.alt} className="flex shrink-0 items-center justify-center">
              <img
                src={logo.src}
                alt={logo.alt}
                loading="lazy"
                className="h-6 w-auto"
              />
            </li>
          ))}
        </ul>
      </Container>
    </motion.section>
  );
}
