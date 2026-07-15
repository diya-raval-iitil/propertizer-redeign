import type { ReactNode } from "react";
import { memo } from "react";
import { motion } from "framer-motion";
import { buttonHover } from "@/animations";
import { cn } from "@/lib/cn";

type SocialButtonProps = {
  href: string;
  label: string;
  children: ReactNode;
  className?: string;
};

function SocialButtonComponent({
  href,
  label,
  children,
  className,
}: SocialButtonProps) {
  return (
    <motion.a
      href={href}
      aria-label={label}
      className={cn(
        "inline-flex size-8 items-center justify-center rounded-full bg-[rgba(255,255,255,0.1)] text-[var(--color-white)] transition-colors duration-[var(--motion-fast)] hover:bg-[rgba(255,255,255,0.2)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-mint)]",
        className,
      )}
      variants={buttonHover}
      initial="rest"
      animate="rest"
      whileHover="hover"
    >
      {children}
    </motion.a>
  );
}

export const SocialButton = memo(SocialButtonComponent);
