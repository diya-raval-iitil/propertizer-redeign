import { memo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { createPortal } from "react-dom";
import { useEffect, useId } from "react";
import { buttonHover, modal, modalOverlay } from "@/animations";
import { Button } from "@/components/ui/Button";
import { comingSoonContent } from "@/content";
import { cn } from "@/lib/cn";

type ComingSoonModalProps = {
  open: boolean;
  onClose: () => void;
};

/** Reusable coming-soon dialog — fade overlay + scale/opacity panel (easeInOut). */
function ComingSoonModalComponent({ open, onClose }: ComingSoonModalProps) {
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {open ? (
        <div className="fixed inset-0 z-[var(--z-modal)]" role="presentation">
          <motion.button
            type="button"
            aria-label="Close dialog"
            className="absolute inset-0 bg-[rgba(0,24,66,0.55)] backdrop-blur-[8px]"
            variants={modalOverlay}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={onClose}
          />

          <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-4">
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              aria-describedby={descriptionId}
              className={cn(
                "pointer-events-auto flex w-full max-w-[560px] flex-col items-center justify-center gap-5 rounded-[24px] bg-[var(--color-white)] px-8 py-8 text-center shadow-[0_24px_64px_-16px_rgba(0,24,66,0.35)]",
                "min-h-[180px] h-auto sm:h-[20vh] sm:w-[30vw] sm:min-w-[420px]",
              )}
              variants={modal}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <h2
                id={titleId}
                className="font-[family-name:var(--font-heading)] text-2xl font-bold leading-8 text-[var(--color-primary-navy)]"
              >
                {comingSoonContent.title}
              </h2>
              <p
                id={descriptionId}
                className="max-w-[28rem] font-[family-name:var(--font-body)] text-base leading-6 text-[var(--color-body)]"
              >
                {comingSoonContent.body}
              </p>
              <motion.div
                initial="rest"
                animate="rest"
                whileHover="hover"
                variants={buttonHover}
              >
                <Button variant="primary" size="sm" type="button" onClick={onClose}>
                  {comingSoonContent.confirm}
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}

export const ComingSoonModal = memo(ComingSoonModalComponent);
