import { motion } from "framer-motion";
import {
  cardHover,
  fadeUp,
  scrollRevealProps,
  staggerContainer,
  staggerItem,
} from "@/animations";
import { BrandMark, useIntroPhase } from "@/components/animations";
import { YAKA_HERO_LOGO_SIZE } from "@/components/animations/yakaLogo";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import type { LegalPageContent, LegalSection } from "@/content/legal";
import { cn } from "@/lib/cn";

type LegalDocumentProps = {
  content: LegalPageContent;
};

function LegalSectionCard({ section }: { section: LegalSection }) {
  return (
    <motion.article
      variants={staggerItem}
      className="min-w-0"
      aria-labelledby={`legal-section-${section.id}`}
    >
      <motion.div
        className={cn(
          "rounded-[var(--radius-sm)] border border-[var(--color-glass-border)]",
          "bg-[rgba(255,255,255,0.82)] p-6 shadow-[var(--shadow-xs)] backdrop-blur-[8px]",
          "will-change-transform tablet:p-8",
        )}
        variants={cardHover}
        initial="rest"
        animate="rest"
        whileHover="hover"
      >
        <h2
          id={`legal-section-${section.id}`}
          className="font-[family-name:var(--font-heading)] text-xl font-bold leading-7 tracking-normal text-[var(--color-primary-navy)] tablet:text-2xl tablet:leading-8"
        >
          {section.title}
        </h2>

        {section.paragraphs.length > 0 ? (
          <div className="mt-4 flex flex-col gap-3">
            {section.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="max-w-3xl font-[family-name:var(--font-body)] text-base font-normal leading-6 text-[var(--color-body)]"
              >
                {paragraph}
              </p>
            ))}
          </div>
        ) : null}

        {section.fields && section.fields.length > 0 ? (
          <dl className="mt-5 grid gap-4 tablet:grid-cols-2">
            {section.fields.map((field) => (
              <div
                key={field.label}
                className="rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[rgba(247,249,251,0.7)] px-4 py-3"
              >
                <dt className="font-[family-name:var(--font-navigation)] text-xs font-bold uppercase tracking-[0.0375rem] text-[var(--color-primary-blue)]">
                  {field.label}
                </dt>
                <dd className="mt-1.5 font-[family-name:var(--font-body)] text-sm font-normal leading-5 text-[var(--color-primary-navy)]">
                  {field.label === "Email" ? (
                    <a
                      href={`mailto:${field.value}`}
                      className="underline decoration-transparent underline-offset-2 transition-[color,text-decoration-color] duration-[var(--motion-fast)] hover:text-[var(--color-primary-blue)] hover:decoration-[var(--color-primary-blue)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary-blue)]"
                    >
                      {field.value}
                    </a>
                  ) : (
                    field.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        ) : null}
      </motion.div>
    </motion.article>
  );
}

/** Shared legal page body — hero + glass section cards. */
export function LegalDocument({ content }: LegalDocumentProps) {
  const { phase, logoDock, logoTransferring } = useIntroPhase();
  const showHeroLogo =
    phase === "ready" && logoDock === "hero" && !logoTransferring;

  return (
    <>
      <section
        className="relative overflow-hidden bg-[var(--color-white)] pb-12 pt-16 tablet:pb-16 tablet:pt-20"
        aria-labelledby="legal-page-heading"
      >
        {/* Atmosphere — same language as landing blur accents */}
        <div
          className="pointer-events-none absolute -left-24 top-0 size-[320px] rounded-full bg-[var(--color-primary-blue)] opacity-[0.07] blur-[80px]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -right-16 top-24 size-[280px] rounded-full bg-[var(--color-mint-soft)] opacity-[0.12] blur-[70px]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute bottom-0 left-1/2 size-[420px] -translate-x-1/2 rounded-full bg-[var(--color-hero-blur)] blur-[64px]"
          aria-hidden
        />

        {/* YAKA mark landing spot (same dock behavior as homepage) */}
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

        <Container className="relative">
          <motion.div
            className="flex max-w-3xl flex-col gap-5"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
          >
            <Badge>{content.badge}</Badge>
            <h1
              id="legal-page-heading"
              className="font-[family-name:var(--font-heading)] text-4xl font-bold leading-tight tracking-normal text-[var(--color-primary-navy)] tablet:text-5xl tablet:leading-[1.15]"
            >
              {content.title}
            </h1>
            <p className="max-w-2xl font-[family-name:var(--font-body)] text-base font-normal leading-6 text-[var(--color-body)] tablet:text-lg tablet:leading-7">
              {content.subtitle}
            </p>
            <p className="font-[family-name:var(--font-navigation)] text-xs font-bold tracking-[0.0375rem] text-[var(--color-primary-blue)]">
              Last updated {content.lastUpdated}
            </p>
          </motion.div>
        </Container>
      </section>

      <section
        className="relative bg-[var(--color-white)] pb-20 pt-4"
        aria-label={`${content.title} details`}
      >
        <div
          className="pointer-events-none absolute right-0 top-32 size-[240px] rounded-full bg-[var(--color-lavender)] opacity-40 blur-[90px]"
          aria-hidden
        />

        <Container className="relative flex max-w-[52rem] flex-col gap-6">
          <motion.article
            className={cn(
              "rounded-[var(--radius-sm)] border border-[var(--color-glass-border)]",
              "bg-[rgba(255,255,255,0.82)] p-6 shadow-[var(--shadow-xs)] backdrop-blur-[8px]",
              "tablet:p-8",
            )}
            variants={fadeUp}
            {...scrollRevealProps}
          >
            <p className="font-[family-name:var(--font-body)] text-base font-normal leading-6 text-[var(--color-body)]">
              {content.intro}
            </p>
          </motion.article>

          <motion.div
            className="flex flex-col gap-6"
            variants={staggerContainer}
            {...scrollRevealProps}
          >
            {content.sections.map((section) => (
              <LegalSectionCard key={section.id} section={section} />
            ))}
          </motion.div>
        </Container>
      </section>
    </>
  );
}
