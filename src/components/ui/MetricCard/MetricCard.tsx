import { memo } from "react";
import { useCountUp } from "@/hooks/useCountUp";
import { cn } from "@/lib/cn";

type MetricCardProps = {
  value: number;
  suffix?: string;
  label: string;
  className?: string;
};

function MetricCardComponent({
  value,
  suffix = "",
  label,
  className,
}: MetricCardProps) {
  const { ref, value: display } = useCountUp({
    target: value,
    duration: 1.75,
  });

  return (
    <div
      ref={ref}
      className={cn("flex flex-col items-center gap-2 text-center", className)}
    >
      <p className="font-[family-name:var(--font-heading)] text-7xl font-normal leading-[1.2] tracking-[-0.06rem] text-[var(--color-white)]">
        {display}
        {suffix}
      </p>
      <p className="font-[family-name:var(--font-navigation)] text-xl font-normal leading-3 tracking-[0.0375rem] text-[var(--color-white)] uppercase">
        {label}
      </p>
    </div>
  );
}

export const MetricCard = memo(MetricCardComponent);
