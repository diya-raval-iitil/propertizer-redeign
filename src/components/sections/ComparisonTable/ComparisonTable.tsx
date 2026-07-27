import type { ReactNode } from "react";
import { memo } from "react";
import { Check, Minus, X } from "lucide-react";
import { motion } from "framer-motion";
import { cardHover, fadeUp, scrollRevealProps } from "@/animations";
import { Container } from "@/components/ui/Container";
import {
  ComparisonCell,
  ComparisonRow,
  ComparisonTable as ComparisonTableUI,
} from "@/components/ui/ComparisonTable";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  comparisonContent,
  type ComparisonValue,
} from "@/content";

function ComparisonValueIcon({ value }: { value: ComparisonValue }) {
  if (value === "check") {
    return (
      <span className="inline-flex justify-center" role="img" aria-label="Included">
        <Check
          className="size-5 text-[var(--color-success)]"
          strokeWidth={2.75}
          aria-hidden
        />
      </span>
    );
  }

  if (value === "cross") {
    return (
      <span className="inline-flex justify-center" role="img" aria-label="Not included">
        <X className="size-5 text-[#ef4444]" strokeWidth={2.75} aria-hidden />
      </span>
    );
  }

  if (value === "dash") {
    return (
      <span className="inline-flex justify-center" role="img" aria-label="Partial">
        <Minus
          className="size-5 text-[var(--color-primary-blue)]"
          strokeWidth={2.75}
          aria-hidden
        />
      </span>
    );
  }

  return (
    <span className="font-[family-name:var(--font-heading)] text-xs font-bold leading-4 text-[var(--color-ink)]">
      Manual
    </span>
  );
}

function ComparisonCards() {
  const [, ...columnLabels] = comparisonContent.columns;

  return (
    <ul className="grid list-none grid-cols-1 gap-4 tablet:grid-cols-2 laptop:hidden">
      {comparisonContent.rows.map((row) => (
        <motion.li
          key={row.feature}
          className="rounded-[var(--radius-sm)] border border-[var(--color-card-border)] bg-[var(--color-white)] p-5 shadow-[var(--shadow-xs)] will-change-transform"
          variants={cardHover}
          initial="rest"
          animate="rest"
          whileHover="hover"
        >
          <h3 className="mb-4 font-[family-name:var(--font-heading)] text-base font-bold leading-6 text-[var(--color-primary-navy)]">
            {row.feature}
          </h3>
          <ul className="flex list-none flex-col gap-3">
            {row.values.map((value, index) => (
              <li
                key={`${row.feature}-${columnLabels[index]}`}
                className="flex items-center justify-between gap-4 border-t border-[var(--color-header-border)] pt-3 first:border-t-0 first:pt-0"
              >
                <span
                  className={
                    index === 0
                      ? "font-[family-name:var(--font-heading)] text-sm font-bold text-[var(--color-primary-blue)]"
                      : "font-[family-name:var(--font-heading)] text-sm font-normal text-[var(--color-body)]"
                  }
                >
                  {columnLabels[index]}
                </span>
                <ComparisonValueIcon value={value} />
              </li>
            ))}
          </ul>
        </motion.li>
      ))}
    </ul>
  );
}

function ComparisonTableSectionComponent() {
  const [, propertizor, agencies, spreadsheets] = comparisonContent.columns;

  return (
    <section
      className="bg-[var(--color-white)] py-10"
      aria-labelledby="comparison-heading"
    >
      <Container className="flex flex-col gap-16">
        <motion.div variants={fadeUp} {...scrollRevealProps}>
          <SectionHeading
            titleId="comparison-heading"
            title={comparisonContent.title}
            description={comparisonContent.description}
            className="gap-6"
          />
        </motion.div>

        <motion.div variants={fadeUp} {...scrollRevealProps}>
          <div className="hidden laptop:block">
            <ComparisonTableUI caption="Feature comparison between Propertizor, traditional agencies, and spreadsheets">
              <thead>
                <ComparisonRow header>
                  <ComparisonCell header scope="col" className="w-[34%]">
                    Features
                  </ComparisonCell>
                  <ComparisonCell header scope="col" align="center" highlighted className="w-[18%]">
                    {propertizor}
                  </ComparisonCell>
                  <ComparisonCell
                    header
                    scope="col"
                    align="center"
                    className="w-[26%] opacity-70"
                  >
                    {agencies}
                  </ComparisonCell>
                  <ComparisonCell
                    header
                    scope="col"
                    align="center"
                    className="w-[22%] opacity-70"
                  >
                    {spreadsheets}
                  </ComparisonCell>
                </ComparisonRow>
              </thead>
              <tbody>
                {comparisonContent.rows.map((row) => {
                  const cells: ReactNode[] = row.values.map((value, index) => (
                    <ComparisonCell
                      key={`${row.feature}-${index}`}
                      align="center"
                      highlighted={index === 0}
                    >
                      <ComparisonValueIcon value={value} />
                    </ComparisonCell>
                  ));

                  return (
                    <ComparisonRow key={row.feature}>
                      <ComparisonCell as="th" scope="row">
                        {row.feature}
                      </ComparisonCell>
                      {cells}
                    </ComparisonRow>
                  );
                })}
              </tbody>
            </ComparisonTableUI>
          </div>

          <ComparisonCards />
        </motion.div>
      </Container>
    </section>
  );
}

export const ComparisonTable = memo(ComparisonTableSectionComponent);
