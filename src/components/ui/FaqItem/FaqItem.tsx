import { memo, useId } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { accordion, accordionChevron } from "@/animations";
import { cn } from "@/lib/cn";

type FaqItemProps = {
  question: string;
  answer: string;
  open: boolean;
  onToggle: () => void;
  className?: string;
};

function FaqItemComponent({
  question,
  answer,
  open,
  onToggle,
  className,
}: FaqItemProps) {
  const reactId = useId();
  const panelId = `faq-panel-${reactId}`;
  const buttonId = `faq-button-${reactId}`;
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className={cn(
        "border-t border-[rgba(0,0,0,0.1)] px-6 first:border-t-0 sm:px-8",
        className,
      )}
    >
      <h3>
        <button
          id={buttonId}
          type="button"
          className="flex w-full items-center justify-between gap-4 py-8 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary-blue)]"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
        >
          <span className="font-[family-name:var(--font-heading)] text-lg font-normal leading-[28.8px] text-[var(--color-primary-navy)]">
            {question}
          </span>
          <motion.span
            className="inline-flex shrink-0"
            variants={accordionChevron}
            initial="collapsed"
            animate={open ? "open" : "collapsed"}
          >
            <ChevronDown
              className="size-3.5 text-[var(--color-primary-navy)]"
              strokeWidth={2.5}
              aria-hidden
            />
          </motion.span>
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            initial={prefersReducedMotion ? false : "collapsed"}
            animate="open"
            exit={prefersReducedMotion ? undefined : "collapsed"}
            variants={
              prefersReducedMotion
                ? {
                    open: { height: "auto", opacity: 1 },
                    collapsed: { height: "auto", opacity: 1 },
                  }
                : accordion
            }
            className="overflow-hidden"
          >
            <p className="pb-8 pr-10 font-[family-name:var(--font-body)] text-base font-normal leading-7 text-[var(--color-body)]">
              {answer}
            </p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export const FaqItem = memo(FaqItemComponent);
