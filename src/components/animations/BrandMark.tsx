import { cn } from "@/lib/cn";
import yakaLogo from "@/assets/logos/yaka_light.png";
import { YAKA_BRAND_BLUE } from "@/components/animations/yakaLogo";

type BrandMarkProps = {
  /** Icon box size in pixels */
  size?: number;
  showCaption?: boolean;
  captionClassName?: string;
  className?: string;
  /** `dark` = white caption on dark surfaces */
  tone?: "light" | "dark";
  /** Tighter stack for the hero corner placement */
  compact?: boolean;
  /** Stretch mark to the parent box (used during fly transfers) */
  fillContainer?: boolean;
};

/** YAKA mark + optional “A YAKA Brand” caption. */
export function BrandMark({
  size = 64,
  showCaption = false,
  captionClassName,
  className,
  tone = "light",
  compact = false,
  fillContainer = false,
}: BrandMarkProps) {
  const isDark = tone === "dark";

  return (
    <div
      className={cn(
        "flex flex-col items-center",
        fillContainer ? "h-full w-full justify-start" : null,
        compact ? "gap-1.5" : "gap-4",
        className,
      )}
    >
      <img
        src={yakaLogo}
        alt=""
        width={size}
        height={size}
        className={cn(
          "object-contain",
          fillContainer && "max-h-[80%] w-auto max-w-full flex-1",
        )}
        style={
          fillContainer
            ? { maxWidth: "100%", maxHeight: showCaption ? "78%" : "100%" }
            : { width: size, height: size, maxWidth: "100%", maxHeight: "100%" }
        }
        decoding="async"
        aria-hidden
      />
      {showCaption ? (
        <p
          className={cn(
            "shrink-0 font-[family-name:var(--font-heading)] text-center font-medium tracking-wide",
            compact ? "text-xs leading-4" : "text-base leading-6",
            captionClassName,
          )}
          style={{ color: isDark ? "var(--color-white)" : YAKA_BRAND_BLUE }}
        >
          A <span className="font-bold tracking-[0.04em]">YAKA</span> Brand
        </p>
      ) : null}
      <span className="sr-only">A YAKA Brand</span>
    </div>
  );
}
