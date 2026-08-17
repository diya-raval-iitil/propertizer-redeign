import { memo, useState } from "react";
import { motion } from "framer-motion";
import { fadeUp, scrollRevealProps } from "@/animations";
import { Container } from "@/components/ui/Container";
import { FaqItem } from "@/components/ui/FaqItem";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { faqContent } from "@/content";

// type DecorativeSquare = {
//   className: string;
// };

// const decorativeSquares: DecorativeSquare[] = [
//   { className: "right-8 top-16 hidden size-[58px] w-[61px] desktop:block" },
//   { className: "right-28 top-28 hidden h-9 w-[38px] desktop:block" },
//   { className: "right-16 top-48 hidden h-[18px] w-[19px] desktop:block" },
//   { className: "right-40 top-56 hidden size-[58px] w-[61px] desktop:block" },
//   { className: "right-10 bottom-24 hidden h-9 w-[38px] desktop:block" },
//   { className: "right-36 bottom-16 hidden h-[18px] w-[19px] desktop:block" },
// ];

// function DecorativeSquares() {
//   return (
//     <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
//       {decorativeSquares.map((square, index) => (
//         <span
//           key={index}
//           className={cn(
//             "absolute bg-[var(--color-white)] opacity-90 shadow-[var(--shadow-decorative)]",
//             square.className,
//           )}
//         />
//       ))}
//     </div>
//   );
// }

function FaqSectionComponent() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-[var(--color-white)] py-10"
      aria-labelledby="faq-heading"
    >
      {/* <DecorativeSquares /> */}

      <Container className="relative max-w-[900px]">
        <motion.div className="flex flex-col gap-14" variants={fadeUp} {...scrollRevealProps}>
          <SectionHeading
            titleId="faq-heading"
            title={faqContent.title}
          />

          <div className="w-full rounded-[var(--radius-sm)]">
            {faqContent.items.map((item) => (
              <FaqItem
                key={item.id}
                question={item.question}
                answer={item.answer}
                open={openId === item.id}
                onToggle={() =>
                  setOpenId((current) => (current === item.id ? null : item.id))
                }
              />
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

export const FaqSection = memo(FaqSectionComponent);
