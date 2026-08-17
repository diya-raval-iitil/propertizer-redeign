import { memo } from "react";
import { motion } from "framer-motion";
import { fadeUp, scrollRevealProps } from "@/animations";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StepBlock } from "@/components/ui/StepBlock";
import { howItWorksContent } from "@/content";
import step1Image from "@/assets/images/how-step-1.svg";
import step2Image from "@/assets/images/how-step-2.svg";
import step3Image from "@/assets/images/how-step-3.svg";

const stepImages = {
  "step-1": step1Image,
  "step-2": step2Image,
  "step-3": step3Image,
} as const;

// type DecorativeSquare = {
//   className: string;
// };

// const decorativeSquares: DecorativeSquare[] = [
//   { className: "right-0 top-20 hidden size-[58px] w-[61px] desktop:block" },
//   { className: "right-24 top-36 hidden h-9 w-[38px] desktop:block" },
//   { className: "left-10 top-[40%] hidden size-[58px] w-[61px] desktop:block" },
//   { className: "left-32 top-[48%] hidden h-9 w-[38px] desktop:block" },
//   { className: "right-8 bottom-32 hidden size-[58px] w-[61px] desktop:block" },
//   { className: "right-28 bottom-48 hidden h-[18px] w-[19px] desktop:block" },
//   { className: "left-16 bottom-24 hidden h-9 w-[38px] desktop:block" },
//   { className: "left-[45%] top-28 hidden h-[18px] w-[19px] laptop:block" },
// ];

// function DecorativeSquares() {
//   return (
//     <div
//       className="pointer-events-none absolute inset-0 overflow-hidden"
//       aria-hidden
//     >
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

/**
 * Figma Lines 1–4: one SVG with two parallel dashed paths
 * zigzagging between step screenshots (desktop only).
 */
// function StepConnectors() {
//   const stroke = "rgba(116,119,129,0.45)";
//   const common = {
//     stroke,
//     strokeWidth: 1.5,
//     strokeDasharray: "6 10",
//     strokeLinecap: "round" as const,
//     fill: "none",
//   };

//   return (
//     <motion.svg
//       className="pointer-events-none absolute inset-x-0 top-0 hidden h-full w-full desktop:block"
//       viewBox="0 0 1200 1960"
//       preserveAspectRatio="none"
//       fill="none"
//       aria-hidden
//       variants={connectorFade}
//       {...scrollRevealProps}
//     >
//       <path d="M298 223 L1014 927 M902 900 L380 1550" {...common} />
//       <path d="M295 249 L1011 953 M878 890 L356 1540" {...common} />
//     </motion.svg>
//   );
// }

function HowItWorksComponent() {
  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden py-16"
      aria-labelledby="how-it-works-heading"
    >
      {/* <DecorativeSquares /> */}

      <Container className="relative flex flex-col gap-20">
        <motion.div variants={fadeUp} {...scrollRevealProps}>
          <SectionHeading
            titleId="how-it-works-heading"
            eyebrow={howItWorksContent.eyebrow}
            title={howItWorksContent.title}
            description={howItWorksContent.description}
          />
        </motion.div>

        <div className="relative flex flex-col gap-16 bg-[#F5F5F6] p-8 rounded-3xl">
          {/* <StepConnectors /> */}
          {howItWorksContent.steps.map((step) => (
            <StepBlock
              key={step.id}
              number={step.number}
              badge={step.badge}
              title={step.title}
              description={step.description}
              checklist={step.checklist}
              image={stepImages[step.id]}
              imageAlt={step.imageAlt}
              layout={step.layout}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}

export const HowItWorks = memo(HowItWorksComponent);
