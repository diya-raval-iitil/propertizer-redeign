import { motion, useReducedMotion } from "framer-motion";
import {
  buttonHover,
  buttonHoverSecondary,
  cardHover,
  decorativeFloat,
  heroFloatCard,
  heroItem,
  heroMedia,
  heroReveal,
  imageFloat,
} from "@/animations";
import { BrandMark, useIntroPhase } from "@/components/animations";
import { YAKA_HERO_LOGO_SIZE } from "@/components/animations/yakaLogo";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { FeatureChip } from "@/components/ui/FeatureChip";
import { heroContent } from "@/content";
import arrowIcon from "@/assets/icons/icon-arrow.svg";
import complianceIcon from "@/assets/icons/icon-compliance.svg";
import maintenanceIcon from "@/assets/icons/icon-maintenance.svg";
import trendIcon from "@/assets/icons/icon-trend.svg";
import heroImage from "@/assets/images/hero-property.jpg";
import { cn } from "@/lib/cn";

type DecorativeSquare = {
  className: string;
  /** Subtle idle float — limited count for performance */
  float?: boolean;
};

const leftSquares: DecorativeSquare[] = [
  { className: "left-[-20px] top-[47px] size-[58px] w-[61px]", float: true },
  { className: "left-[-50px] top-[509px] size-[58px] w-[61px]" },
  { className: "left-[41px] top-[733px] size-[58px] w-[61px]", float: true },
  { className: "left-[207px] top-[451px] size-[58px] w-[61px]" },
  { className: "left-[151px] top-[567px] h-9 w-[38px]" },
  { className: "left-[179px] top-[773px] h-9 w-[38px]" },
  { className: "left-[11px] top-[661px] h-9 w-[38px]" },
  { className: "left-[76px] top-[363px] h-9 w-[38px]", float: true },
  { className: "left-[258px] top-[-9px] h-[18px] w-[19px]" },
  { className: "left-[277px] top-[345px] h-[18px] w-[19px]" },
  { className: "left-[313px] top-[679px] h-[18px] w-[19px]" },
  { className: "left-[228px] top-[105px] h-[18px] w-[19px]" },
  { className: "left-[72px] top-[509px] h-[18px] w-[19px]" },
  { className: "left-[95px] top-[215px] h-9 w-[38px]" },
  { className: "left-[107px] top-[78px] h-[27px] w-7" },
  { className: "left-[95px] top-[-27px] h-9 w-[38px]" },
];

const rightSquares: DecorativeSquare[] = [
  { className: "right-[-58px] top-[677px] h-[58px] w-[61px] rotate-180", float: true },
  { className: "right-[579px] top-[695px] h-[58px] w-[61px] rotate-180" },
  { className: "right-[-27px] top-[215px] h-[58px] w-[61px] rotate-180", float: true },
  { className: "right-[64px] top-[-9px] h-[58px] w-[61px] rotate-180" },
  { className: "right-[230px] top-[273px] h-[58px] w-[61px] rotate-180" },
  { className: "right-[174px] top-[179px] h-9 w-[38px] rotate-180" },
  { className: "right-[202px] top-[-27px] h-9 w-[38px] rotate-180" },
  { className: "right-[34px] top-[85px] h-9 w-[38px] rotate-180" },
  { className: "right-[99px] top-[383px] h-9 w-[38px] rotate-180" },
  { className: "right-[281px] top-[773px] h-[18px] w-[19px] rotate-180" },
  { className: "right-[300px] top-[419px] h-[18px] w-[19px] rotate-180" },
  { className: "right-[336px] top-[85px] h-[18px] w-[19px] rotate-180" },
  { className: "right-[251px] top-[659px] h-[18px] w-[19px] rotate-180" },
  { className: "right-[95px] top-[255px] h-[18px] w-[19px] rotate-180" },
  { className: "right-[118px] top-[531px] h-9 w-[38px] rotate-180" },
  { className: "right-[130px] top-[677px] h-[27px] w-7 rotate-180" },
];

function DecorativeSquares() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {[...leftSquares, ...rightSquares].map((square, index) => {
        const className = cn(
          "absolute bg-[var(--color-white)] opacity-90 shadow-[var(--shadow-decorative)]",
          square.className,
        );

        if (square.float && !prefersReducedMotion) {
          return (
            <motion.span
              key={index}
              className={className}
              variants={decorativeFloat}
              initial="initial"
              animate="animate"
              style={{ willChange: "transform, opacity" }}
            />
          );
        }

        return <span key={index} className={className} />;
      })}
    </div>
  );
}

export function Hero() {
  const { phase, logoDock, logoTransferring } = useIntroPhase();
  const showHeroLogo =
    phase === "ready" && logoDock === "hero" && !logoTransferring;

  return (
    <section
      id="home"
      className="relative flex h-screen max-h-[100vh] items-center overflow-hidden bg-[var(--color-white)] py-12 tablet:py-20"
      aria-labelledby="hero-heading"
    >
      <DecorativeSquares />

      <div
        id="yaka-logo-anchor"
        className="pointer-events-none absolute right-4 top-4 z-[5] flex w-[96px] flex-col items-center tablet:right-6 tablet:top-6 laptop:right-8"
        style={{ minHeight: YAKA_HERO_LOGO_SIZE + 28 }}
        aria-hidden={!showHeroLogo}
      >
        {showHeroLogo ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.28, ease: [0.45, 0, 0.55, 1] }}
            className="flex w-full flex-col items-center"
          >
            <BrandMark
              size={YAKA_HERO_LOGO_SIZE}
              showCaption
              compact
              captionClassName="text-xs leading-4"
            />
          </motion.div>
        ) : null}
      </div>

      <Container className="relative mx-auto w-full max-w-[1380px]">
        <div className="flex w-full flex-col items-center gap-12 laptop:flex-row laptop:justify-between laptop:gap-8">
          <motion.div
            className="flex w-full max-w-[534px] flex-col gap-[23px] pt-1"
            variants={heroReveal}
            initial="hidden"
            animate="visible"
          >
            <motion.h1
              id="hero-heading"
              className="font-[family-name:var(--font-heading)] text-[clamp(2rem,5vw,3rem)] font-extrabold leading-[1.25] tracking-[-0.06rem] text-[var(--color-primary-navy)]"
              variants={heroItem}
            >
              <span className="block">{heroContent.titleLine1}</span>
              <span className="block text-[var(--color-primary-blue)]">
                {heroContent.titleAccent}
              </span>
            </motion.h1>

            <motion.p
              className="max-w-[512px] font-[family-name:var(--font-body)] text-md leading-[28.8px] text-[var(--color-body)]"
              variants={heroItem}
            >
              {heroContent.body}
            </motion.p>

            <motion.div
              className="flex flex-col gap-4 pt-2 sm:flex-row sm:gap-4"
              variants={heroItem}
            >
              <FeatureChip
                icon={
                  <img
                    src={maintenanceIcon}
                    alt=""
                    width={22}
                    height={18}
                    className="h-[18px] w-[22px]"
                  />
                }
                label={heroContent.chips[0].label}
              />
              <FeatureChip
                icon={
                  <img
                    src={complianceIcon}
                    alt=""
                    width={16}
                    height={20}
                    className="h-5 w-4"
                  />
                }
                label={heroContent.chips[1].label}
              />
            </motion.div>

            <motion.div className="flex flex-wrap gap-4 pt-4" variants={heroItem}>
              <motion.div
                initial="rest"
                animate="rest"
                whileHover="hover"
                variants={buttonHover}
              >
                <Button
                  variant="primary"
                  size="md"
                  className="shadow-[var(--shadow-lg)]"
                  href="#contact"
                >
                  {heroContent.primaryCta}
                </Button>
              </motion.div>
              <motion.div
                initial="rest"
                animate="rest"
                whileHover="hover"
                variants={buttonHoverSecondary}
              >
                <Button variant="secondary" size="md" href="#contact">
                  {heroContent.secondaryCta}
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.div
            className="relative flex w-full max-w-[576px] items-center justify-center px-0 tablet:px-8"
            variants={heroMedia}
            initial="hidden"
            animate="visible"
          >
            <div
              className="absolute inset-0 rounded-[var(--radius-pill)] bg-[var(--color-hero-blur)] blur-[32px]"
              aria-hidden
            />

            <div className="relative w-full max-w-[512px]">
              {/* Added h-[320px] tablet:h-[480px] to constrain container height */}
              <div className="h-[320px] overflow-hidden rounded-[var(--radius-lg)] border-4 border-[var(--color-white)] p-1 shadow-[var(--shadow-xl)] tablet:h-[480px]">
                <img
                  src={heroImage}
                  alt="Modern luxury home managed with Propertizor"
                  width={504}
                  height={630}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  /* Changed h-auto to h-full to fill the constrained height crop-style */
                  className="h-full w-full rounded-[20px] object-cover"
                />
              </div>

              <motion.div
                className="absolute -right-6 -top-6 hidden tablet:block"
                variants={heroFloatCard}
                initial="hidden"
                animate="visible"
              >
                <motion.div
                  variants={imageFloat}
                  initial="initial"
                  animate="animate"
                >
                  <motion.aside
                    className="w-48 rounded-[var(--radius-md)] border border-[var(--color-glass-border)] bg-[rgba(255,255,255,0.8)] p-[25px] shadow-[var(--shadow-md)] backdrop-blur-[6px]"
                    variants={cardHover}
                    initial="rest"
                    animate="rest"
                    whileHover="hover"
                    aria-label="Total properties overview"
                  >
                    <p className="font-[family-name:var(--font-navigation)] text-[10px] font-semibold leading-[15px] text-[var(--color-body)]">
                      {heroContent.stats.properties.label}
                    </p>
                    <p className="mt-1 font-[family-name:var(--font-heading)] text-base leading-6 text-[var(--color-primary-navy)]">
                      {heroContent.stats.properties.value}
                    </p>
                    <p className="mt-1 flex items-center gap-1 font-[family-name:var(--font-heading)] text-[10px] font-bold leading-[15px] text-[var(--color-success)]">
                      <img src={trendIcon} alt="" width={10} height={6} className="h-1.5 w-2.5" />
                      {heroContent.stats.properties.trend}
                    </p>
                  </motion.aside>
                </motion.div>
              </motion.div>

              <motion.div
                className="absolute -left-8 bottom-12 hidden tablet:block"
                variants={heroFloatCard}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.7 }}
              >
                <motion.div
                  variants={imageFloat}
                  initial="initial"
                  animate="animate"
                  transition={{ delay: 0.5 }}
                >
                  <motion.aside
                    className="w-56 rounded-[var(--radius-md)] border border-[var(--color-glass-border)] bg-[rgba(255,255,255,0.8)] p-[17px] shadow-[var(--shadow-md)] backdrop-blur-[6px]"
                    variants={cardHover}
                    initial="rest"
                    animate="rest"
                    whileHover="hover"
                    aria-label="Open requests overview"
                  >
                    <p className="font-[family-name:var(--font-navigation)] text-[10px] font-semibold leading-[15px] text-[var(--color-body)]">
                      {heroContent.stats.requests.label}
                    </p>
                    <p className="mt-2 font-[family-name:var(--font-heading)] text-base leading-6 text-[var(--color-primary-navy)]">
                      {heroContent.stats.requests.value}
                    </p>
                    <a
                      href="#contact"
                      className="mt-2 inline-flex items-center gap-1 font-[family-name:var(--font-heading)] text-[10px] font-bold leading-[15px] text-[var(--color-primary-blue)] underline decoration-transparent underline-offset-2 transition-[color,text-decoration-color] duration-[var(--motion-fast)] hover:decoration-[var(--color-primary-blue)]"
                    >
                      {heroContent.stats.requests.link}
                      <img src={arrowIcon} alt="" width={8} height={8} className="size-2" />
                    </a>
                  </motion.aside>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}