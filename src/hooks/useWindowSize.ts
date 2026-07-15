import { useEffect, useState } from "react";
import { breakpoints } from "@/constants/breakpoints";
import { debounce } from "@/lib/helpers";

type WindowSize = {
  width: number;
  height: number;
  isMobile: boolean;
  isTablet: boolean;
  isLaptop: boolean;
  isDesktop: boolean;
};

function getSize(): WindowSize {
  const width = window.innerWidth;
  const height = window.innerHeight;

  return {
    width,
    height,
    isMobile: width < breakpoints.tablet,
    isTablet: width >= breakpoints.tablet && width < breakpoints.laptop,
    isLaptop: width >= breakpoints.laptop && width < breakpoints.desktop,
    isDesktop: width >= breakpoints.desktop,
  };
}

export function useWindowSize() {
  const [size, setSize] = useState<WindowSize>(() =>
    typeof window === "undefined"
      ? {
          width: breakpoints.desktop,
          height: 800,
          isMobile: false,
          isTablet: false,
          isLaptop: false,
          isDesktop: true,
        }
      : getSize(),
  );

  useEffect(() => {
    const onResize = debounce(() => setSize(getSize()), 120);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return size;
}
