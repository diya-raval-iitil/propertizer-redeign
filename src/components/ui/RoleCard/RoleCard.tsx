import type { ReactNode } from "react";
import { memo } from "react";
import { motion } from "framer-motion";
import { cardHover } from "@/animations";
import { IconContainer } from "@/components/ui/IconContainer";
import { roleBenefitsContent } from "@/content";
import { cn } from "@/lib/cn";

type RoleCardProps = {
  icon: ReactNode;
  title: string;
  description: string;
  href: string;
  iconTone?: "lavender" | "lavenderAlt" | "mint" | "navy";
  featured?: boolean;
  className?: string;
};

function RoleCardComponent({
  icon,
  title,
  description,
  href,
  iconTone = "lavender",
  featured = false,
  className,
}: RoleCardProps) {
  return (
    <motion.article
      className={cn(
        "flex h-full flex-col items-center gap-4 rounded-[var(--radius-sm)] border bg-[var(--color-white)] text-center will-change-transform",
        featured
          ? "relative z-[1] border-2 border-[var(--color-primary-blue)] px-[42px] pb-[44px] pt-[42px] shadow-[3px_3px_6px_rgba(0,0,0,0.14)] desktop:-my-2"
          : "border-[var(--color-header-border)] px-[41px] pb-[45px] pt-[41px] shadow-[3px_3px_1px_rgba(0,0,0,0.1)]",
        className,
      )}
      variants={cardHover}
      initial="rest"
      animate="rest"
      whileHover="hover"
    >
      <IconContainer
        tone={iconTone}
        size="lg"
        className="rounded-full"
        aria-hidden
      >
        {icon}
      </IconContainer>

      <h3 className="pt-4 font-[family-name:var(--font-heading)] text-base font-normal leading-6 text-[var(--color-primary-navy)]">
        {title}
      </h3>

      <p className="pb-[10px] font-[family-name:var(--font-body)] text-sm font-normal leading-5 text-[var(--color-body)]">
        {description}
      </p>

      <a
        href={href}
        className="mt-auto font-[family-name:var(--font-heading)] text-sm font-bold leading-5 text-[var(--color-primary-blue)] underline decoration-solid underline-offset-2 transition-[text-decoration-color,text-decoration-thickness] duration-[var(--motion-fast)] hover:decoration-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary-blue)]"
      >
        {roleBenefitsContent.learnMore}
      </a>
    </motion.article>
  );
}

export const RoleCard = memo(RoleCardComponent);
