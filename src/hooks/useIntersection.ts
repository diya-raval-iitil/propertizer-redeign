import { useEffect, useState, type RefObject } from "react";

type UseIntersectionOptions = IntersectionObserverInit & {
  once?: boolean;
};

export function useIntersection<T extends Element>(
  ref: RefObject<T | null>,
  options: UseIntersectionOptions = {},
) {
  const { once = true, root = null, rootMargin = "0px", threshold = 0.2 } =
    options;
  const [isIntersecting, setIsIntersecting] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;

        if (entry.isIntersecting) {
          setIsIntersecting(true);
          if (once) observer.unobserve(node);
        } else if (!once) {
          setIsIntersecting(false);
        }
      },
      { root, rootMargin, threshold },
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [ref, once, root, rootMargin, threshold]);

  return isIntersecting;
}
