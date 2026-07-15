import { motion } from "framer-motion";
import { fadeUp } from "@/animations";
import { Container } from "@/components/ui/Container";
import { trustContent } from "@/content";
import user1 from "@/assets/avatars/user-1.webp";
import user2 from "@/assets/avatars/user-2.webp";
import user3 from "@/assets/avatars/user-3.webp";
import estatePlus from "@/assets/logos/estate-plus.svg";
import fortune from "@/assets/logos/fortune.svg";
import metro from "@/assets/logos/metro.svg";
import realty from "@/assets/logos/realty.svg";
import { cn } from "@/lib/cn";

const avatars = [
  { src: user1, alt: "Propertizor customer portrait 1" },
  { src: user2, alt: "Propertizor customer portrait 2" },
  { src: user3, alt: "Propertizor customer portrait 3" },
];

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
      aria-label="Customer trust and partners"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
    >
      <Container className="flex min-h-[114px] flex-col items-start justify-between gap-6 border-y border-[var(--color-header-border)] py-[33px] tablet:flex-row tablet:flex-wrap tablet:items-center desktop:flex-nowrap">
        <div className="flex items-center gap-4">
            <div className="relative flex items-center">
            {avatars.map((avatar, index) => (
              <img
                key={avatar.src}
                src={avatar.src}
                alt={avatar.alt}
                width={48}
                height={48}
                loading="lazy"
                className={cn(
                  "size-12 rounded-full border-2 border-[var(--color-white)] object-cover",
                  index === 0 && "relative z-[3]",
                  index === 1 && "relative z-[2] -ml-4",
                  index === 2 && "relative z-[1] -ml-4",
                )}
              />
            ))}
          </div>
          <p className="max-w-[200px] font-[family-name:var(--font-heading)] text-sm font-bold leading-5 text-[var(--color-body)]">
            <span className="block">{trustContent.message[0]}</span>
            <span className="block">{trustContent.message[1]}</span>
          </p>
        </div>

        <ul className="flex flex-wrap items-center gap-x-12 gap-y-4 opacity-50">
          {partnerLogos.map((logo) => (
            <li key={logo.alt}>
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
