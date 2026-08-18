import { motion } from "framer-motion";

import {
  buttonHover,
  buttonHoverSecondary,
  cardHover,
  heroFloatCard,
  heroItem,
  heroMedia,
  heroReveal,
  imageFloat,
} from "@/animations";

import { introConfig } from "@/components/intro";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui";

// type DecorativeSquare = {
//   className: string;
//   float?: boolean;
// };

type HeroStats = {
  label: string;
  description: string;
  trend: string;
  trendLabel: string;
};

export type HeroContent = {
  eyebrow?: string;
  titleLine1: string;
  titleLine2?: string;
  body?: string;
  primaryCta?: string;
  secondaryCta?: string;
  contactInfo?: {
    text: string;
    email: string;
  };
  stats?: {
    properties?: HeroStats;
  };
};

type HeroProps = {
  heroContent: HeroContent;
  heroImage: string;
  trendIcon?: string;
};

// const leftSquares: DecorativeSquare[] = [
//   {
//     className: "left-[-20px] top-[47px] size-[58px]",
//     float: true,
//   },
//   {
//     className: "left-[-50px] top-[509px] size-[58px]",
//   },
//   {
//     className: "left-[41px] top-[733px] size-[58px]",
//     float: true,
//   },
//   {
//     className: "left-[207px] top-[451px] size-[58px]",
//   },
//   {
//     className: "left-[151px] top-[567px] h-9 w-[38px]",
//   },
//   {
//     className: "left-[76px] top-[363px] h-9 w-[38px]",
//     float: true,
//   },
//   {
//     className: "left-[258px] top-[-9px] h-[18px] w-[19px]",
//   },
// ];

// const rightSquares: DecorativeSquare[] = [
//   {
//     className: "right-[-58px] top-[677px] size-[58px] rotate-180",
//     float: true,
//   },
//   {
//     className: "right-[-27px] top-[215px] size-[58px] rotate-180",
//     float: true,
//   },
//   {
//     className: "right-[64px] top-[-9px] size-[58px] rotate-180",
//   },
//   {
//     className: "right-[230px] top-[273px] size-[58px] rotate-180",
//   },
//   {
//     className: "right-[174px] top-[179px] h-9 w-[38px] rotate-180",
//   },
//   {
//     className: "right-[34px] top-[85px] h-9 w-[38px] rotate-180",
//   },
// ];

// function DecorativeSquares() {
//   const prefersReducedMotion = useReducedMotion();

//   return (
//     <div
//       className="pointer-events-none absolute inset-0 z-[1] hidden overflow-hidden laptop:block"
//       aria-hidden
//     >
//       {[...leftSquares, ...rightSquares].map((square, index) => {
//         const className = cn(
//           "absolute bg-white/10 opacity-60",
//           square.className,
//         );

//         if (square.float && !prefersReducedMotion) {
//           return (
//             <motion.span
//               key={index}
//               className={className}
//               variants={decorativeFloat}
//               initial="initial"
//               animate="animate"
//             />
//           );
//         }

//         return <span key={index} className={className} />;
//       })}
//     </div>
//   );
// }

function PropertyThumbnails({ heroImage }: { heroImage: string }) {
  return (
    <div className="flex -space-x-2.5 sm:-space-x-3">
      {[0, 1, 2, 3, 4].map((index) => (
        <div
          key={index}
          className="size-7 shrink-0 overflow-hidden rounded-full border-2 border-white/80 bg-white sm:size-9"
        >
          <img
            src={heroImage}
            alt=""
            className="h-full w-full object-cover"
            style={{
              objectPosition: `${20 + index * 17}% center`,
            }}
          />
        </div>
      ))}
    </div>
  );
}

export function Hero({ heroContent, heroImage, trendIcon }: HeroProps) {
  const hasPrimaryCta = Boolean(heroContent.primaryCta);
  const hasSecondaryCta = Boolean(heroContent.secondaryCta);
  const hasStatsCard = Boolean(heroContent.stats?.properties);
  const hasButtons = hasPrimaryCta || hasSecondaryCta;
  const hasContactInfo = Boolean(heroContent.contactInfo);

  return (
    <section
      id="home"
      className="relative px-3 pb-5 pt-3 sm:px-4 laptop:px-5"
      aria-labelledby="hero-heading"
    >
      <div className="mx-auto w-full max-w-[1500px] overflow-hidden rounded-[20px]  ring-1 ring-white/5">
        <div className="relative min-h-[100svh] overflow-hidden">
          {/* Hero background image */}
          <motion.div
            className="absolute inset-0"
            variants={heroMedia}
            initial="hidden"
            animate="visible"
          >
            <img
              src={heroImage}
              alt="Modern luxury property"
              width={1920}
              height={1080}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="h-full w-full object-cover object-center"
            />
          </motion.div>

          {/* Left dark overlay */}
          <div
            className="absolute inset-0 z-[1] "
            aria-hidden
          />

          {/* Bottom dark overlay */}
          <div
            className="absolute inset-x-0 bottom-0 z-[1] h-[45%]"
            aria-hidden
          />

          {/* Decorative elements */}
          {/* <DecorativeSquares /> */}

          {/* Intro animation anchor */}
          <div
            id={introConfig.heroAnchorId}
            className="pointer-events-none absolute right-4 top-24 z-[5] tablet:right-6 laptop:right-8"
            style={{
              width: introConfig.heroLogoSize,
              height: introConfig.heroLogoSize,
            }}
            aria-hidden
          />

          {/* Hero content */}
          <Container className="relative z-[3] w-full pb-20 pt-[130px] laptop:pb-20">
            <div className="relative flex min-h-[calc(100svh-82px)] items-center">
              <motion.div
                className="relative w-full max-w-[650px]"
                variants={heroReveal}
                initial="hidden"
                animate="visible"
              >
                {/* Eyebrow */}
                {heroContent.eyebrow && (
                  <motion.p
                    className="mb-7 font-[family-name:var(--font-body)] text-xl font-normal uppercase tracking-[0.015em] text-white tablet:text-lg max-[767px]:text-base"
                    variants={heroItem}
                  >
                    {heroContent.eyebrow}
                  </motion.p>
                )}

                {/* Heading */}
                <motion.h1
                  id="hero-heading"
                  className="max-w-[650px] font-[family-name:var(--font-heading)] text-[clamp(3rem,3.5vw,3.8rem)] font-normal leading-[1.15] tracking-[-0.055em] text-white! tablet:text-[clamp(2.6rem,5vw,3rem)] max-[767px]:text-[clamp(2.2rem,9vw,2.9rem)]"
                  variants={heroItem}
                >
                  <span className="block">{heroContent.titleLine1}</span>

                  {heroContent.titleLine2 && (
                    <span className="block">{heroContent.titleLine2}</span>
                  )}
                </motion.h1>

                {/* Description */}
                {heroContent.body && (
                  <motion.p
                    className="mt-6 max-w-[570px] font-[family-name:var(--font-body)] text-base font-normal leading-7 text-white/90 tablet:text-lg laptop:text-[20px]"
                    variants={heroItem}
                  >
                    {heroContent.body}
                  </motion.p>
                )}

                {/* CTA buttons */}
                {hasButtons && (
                  <motion.div
                    className="flex flex-wrap gap-4 pt-8"
                    variants={heroItem}
                  >
                    {hasPrimaryCta && (
                      <motion.div
                        initial="rest"
                        animate="rest"
                        whileHover="hover"
                        variants={buttonHover}
                        className="w-full sm:w-auto"
                      >
                        <Button
                          variant="primary"
                          size="md"
                          href="/contact"
                          className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[12px] border border-white/25 bg-[#0766e8]  text-[16px] font-medium text-white shadow-lg transition-colors hover:bg-[#005bd1] sm:w-auto"
                        >
                          {heroContent.primaryCta}
                        </Button>
                      </motion.div>
                    )}

                    {hasSecondaryCta && (
                      <motion.div
                        initial="rest"
                        animate="rest"
                        whileHover="hover"
                        variants={buttonHoverSecondary}
                        className="w-full sm:w-auto"
                      >
                        <Button
                          variant="secondary"
                          size="md"
                          href="/contact"
                          className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[12px] border border-white/25 bg-black/20 text-[16px] font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/10 sm:w-auto"
                        >
                          {heroContent.secondaryCta}
                        </Button>
                      </motion.div>
                    )}
                  </motion.div>
                )}

                {/* Contact information when there are no CTA buttons */}
                {!hasButtons && hasContactInfo && (
                  <motion.div
                    className="flex flex-col gap-5 pt-8 sm:flex-row sm:items-center sm:gap-8"
                    variants={heroItem}
                  >
                    <motion.div className="font-[family-name:var(--font-body)] text-lg text-white/80 tablet:text-base max-[767px]:text-sm">
                      {heroContent.contactInfo?.text}
                    </motion.div>

                    <a
                      href={`mailto:${heroContent.contactInfo?.email}`}
                      className="font-[family-name:var(--font-body)] text-2xl text-white underline decoration-white/50 underline-offset-4 transition-colors hover:text-white hover:decoration-white tablet:text-xl max-[767px]:text-lg"
                    >
                      {heroContent.contactInfo?.email}
                    </a>
                  </motion.div>
                )}

                {/* Total Properties card */}
                {hasStatsCard && heroContent.stats?.properties && (
                  <motion.div
  className="relative z-[4] mt-8 w-full min-w-0 xl:absolute xl:bottom-[-84px] xl:left-[calc(100%+40px)] xl:mt-0 xl:w-[480px] 2xl:w-[520px]"
  variants={heroFloatCard}
  initial="hidden"
  animate="visible"
>
                    <motion.div
                      variants={imageFloat}
                      initial="initial"
                      animate="animate"
                      className="w-full min-w-0"
                    >
                      <motion.aside
                        className="flex min-h-[124px] w-full min-w-0 items-center overflow-hidden rounded-[22px] border border-white/10 bg-gradient-to-r from-[#263c50]/95 via-[#303942]/90 to-[#222c36]/95 px-4 py-5 shadow-2xl backdrop-blur-md sm:px-5 xl:px-7"
                        variants={cardHover}
                        initial="rest"
                        animate="rest"
                        whileHover="hover"
                        aria-label={`${heroContent.stats.properties.label} overview`}
                      >
                        {/* Card text */}
                        <div className="min-w-0 flex-1 border-r border-white/20 pr-3 sm:pr-4 xl:pr-6">
                          <p className="font-[family-name:var(--font-body)] text-base font-medium text-white sm:text-lg xl:text-[21px]">
                            {heroContent.stats.properties.label}
                          </p>

                          <p className="mt-2 max-w-[170px] font-[family-name:var(--font-body)] text-sm font-medium leading-[18px] text-white sm:max-w-[200px] sm:text-[14px] sm:leading-[20px] xl:max-w-[240px] xl:text-[15px] xl:leading-[22px]">
                            {heroContent.stats.properties.description}
                          </p>
                        </div>

                        {/* Card stats */}
                        <div className="flex min-w-0 shrink-0 flex-col items-center gap-4 pl-3 sm:pl-4 xl:gap-5 xl:pl-6">
                          <div className="max-w-full overflow-hidden">
                            <PropertyThumbnails heroImage={heroImage} />
                          </div>

                          <div className="flex max-w-full items-center gap-1.5 whitespace-nowrap text-xs text-white sm:text-sm">
                            <span className="flex shrink-0 items-center gap-1">
                              {trendIcon && (
                                <img
                                  src={trendIcon}
                                  alt=""
                                  width={10}
                                  height={6}
                                  className="h-1.5 w-2.5 shrink-0 brightness-0 invert"
                                />
                              )}

                              <strong className="text-[18px]">
                                {heroContent.stats.properties.trend}
                              </strong>
                            </span>

                            <span className="text-[18px]">
                              {heroContent.stats.properties.trendLabel}
                            </span>
                          </div>
                        </div>
                      </motion.aside>
                    </motion.div>
                  </motion.div>
                )}
              </motion.div>
            </div>
          </Container>
        </div>
      </div>
    </section>
  );
}
