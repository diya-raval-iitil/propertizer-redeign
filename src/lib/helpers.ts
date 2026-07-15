/** Debounce for resize / scroll listeners */
export function debounce<Args extends unknown[]>(
  fn: (...args: Args) => void,
  wait = 150,
) {
  let timer: ReturnType<typeof setTimeout> | undefined;

  return (...args: Args) => {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => fn(...args), wait);
  };
}

/** Clamp a number between min and max */
export function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

/** Rem units from px at 16px root */
export function pxToRem(px: number) {
  return `${px / 16}rem`;
}

/** Build responsive image `sizes` attribute helper */
export function imageSizes(options: {
  mobile?: string;
  tablet?: string;
  desktop?: string;
  defaultSize?: string;
}) {
  const {
    mobile = "100vw",
    tablet = "50vw",
    desktop = "33vw",
    defaultSize = "100vw",
  } = options;

  return `(max-width: 767px) ${mobile}, (max-width: 1279px) ${tablet}, (min-width: 1280px) ${desktop}, ${defaultSize}`;
}

/** Prefer WEBP with graceful fallbacks via picture sources (strategy helper) */
export function preferWebpSrc(src: string) {
  if (src.endsWith(".webp")) return src;
  return src.replace(/\.(jpe?g|png)$/i, ".webp");
}

/** Safe external URL check */
export function isExternalUrl(url: string) {
  return /^https?:\/\//i.test(url);
}
