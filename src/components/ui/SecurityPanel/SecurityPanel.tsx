import { memo } from "react";
import { cn } from "@/lib/cn";

type SecurityPanelProps = {
  image: string;
  alt: string;
  className?: string;
};

function SecurityPanelComponent({ image, alt, className }: SecurityPanelProps) {
  return (
    <div
      className={cn(
        "relative min-w-0 flex-1 overflow-hidden rounded-[var(--radius-sm)] bg-[var(--color-navy-deep)] p-8 shadow-[var(--shadow-lg)]",
        className,
      )}
    >
      <img
        src={image}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="aspect-[504/275] w-full rounded-[var(--radius-sm)] object-cover"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[rgba(0,24,66,0.8)] to-[rgba(0,24,66,0)]"
        aria-hidden
      />
    </div>
  );
}

export const SecurityPanel = memo(SecurityPanelComponent);
