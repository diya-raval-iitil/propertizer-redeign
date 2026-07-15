import type { LucideIcon, LucideProps } from "lucide-react";
import { cn } from "@/lib/cn";

type IconProps = LucideProps & {
  icon: LucideIcon;
};

/** Lucide wrapper — icons come from Lucide; swap for Figma exports in Phase 1 where needed */
export function Icon({ icon: LucideGlyph, className, ...props }: IconProps) {
  return (
    <LucideGlyph
      aria-hidden={props["aria-label"] ? undefined : true}
      className={cn("shrink-0", className)}
      {...props}
    />
  );
}
