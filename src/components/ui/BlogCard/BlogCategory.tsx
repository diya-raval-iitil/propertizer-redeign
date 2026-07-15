import { memo } from "react";
import { cn } from "@/lib/cn";

type BlogCategoryProps = {
  children: string;
  className?: string;
};

function BlogCategoryComponent({ children, className }: BlogCategoryProps) {
  return (
    <p
      className={cn(
        "font-[family-name:var(--font-heading)] text-xs font-bold uppercase leading-4 tracking-[0.0375rem] text-[var(--color-primary-blue)]",
        className,
      )}
    >
      {children}
    </p>
  );
}

export const BlogCategory = memo(BlogCategoryComponent);
