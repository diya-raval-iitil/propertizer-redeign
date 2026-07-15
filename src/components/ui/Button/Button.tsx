import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "secondary" | "ghost" | "inverse" | "outlineOnDark";
type ButtonSize = "sm" | "md" | "lg";

type SharedButtonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children?: ReactNode;
};

type ButtonAsButton = SharedButtonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsLink = SharedButtonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "type"> & {
    href: string;
  };

type ButtonProps = ButtonAsButton | ButtonAsLink;

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--color-primary-navy)] text-[var(--color-white)] shadow-[var(--shadow-sm)] hover:bg-[color-mix(in_srgb,var(--color-primary-navy)_92%,white)]",
  secondary:
    "border-2 border-[var(--color-outline)] text-[var(--color-primary-navy)] bg-transparent hover:bg-[var(--color-primary-navy)]/5",
  ghost: "bg-transparent text-[var(--color-body)] hover:text-[var(--color-primary-navy)]",
  inverse:
    "bg-[var(--color-white)] text-[var(--color-primary-navy)] shadow-[var(--shadow-sm)] hover:bg-[var(--color-lavender)]",
  outlineOnDark:
    "border-2 border-[var(--color-white)] bg-transparent text-[var(--color-white)] hover:bg-[var(--color-white)]/10",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-6 py-2 text-base",
  md: "px-8 py-[1.125rem] text-lg",
  lg: "px-8 py-[1.125rem] text-lg",
};

const baseClasses =
  "inline-flex items-center justify-center rounded-[var(--radius-sm)] font-[family-name:var(--font-heading)] font-bold transition-colors duration-[var(--motion-fast)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary-blue)]";

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = cn(baseClasses, variantClasses[variant], sizeClasses[size], className);

  if ("href" in props && props.href) {
    const { href, ...anchorProps } = props;
    return (
      <a href={href} className={classes} {...anchorProps}>
        {children}
      </a>
    );
  }

  const { type = "button", ...buttonProps } = props as ButtonAsButton;

  return (
    <button type={type} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
