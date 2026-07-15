import { memo, useId } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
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
          <span className="font-[family-name:var(--font-heading)] text-xl font-normal leading-[1.5] text-[var(--color-primary-navy)] tablet:text-[1.375rem]">
            {question}
          </span>
          <ChevronDown
            className={cn(
              "size-3.5 shrink-0 text-[var(--color-primary-navy)] transition-transform duration-[var(--motion-fast)]",
              open && "rotate-180",
            )}
            strokeWidth={2.5}
            aria-hidden
          />
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            initial={
              prefersReducedMotion
                ? { height: "auto", opacity: 1 }
                : { height: 0, opacity: 0 }
            }
            animate={{ height: "auto", opacity: 1 }}
            exit={
              prefersReducedMotion
                ? { height: "auto", opacity: 1 }
                : { height: 0, opacity: 0 }
            }
            transition={{ type: "spring", stiffness: 300, damping: 28 }}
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
