import { useEffect, useRef, useState } from 'react';

/** Fast start, gentle stop: the number slows down as it reaches the target. */
function easeOutCubic(progress: number): number {
  return 1 - (1 - progress) ** 3;
}

/**
 * Counts from 0 up to `target` the first time the element scrolls into view.
 *
 * - Starts at 0 even in the server HTML. Starting at the final number would make it
 *   jump back to 0 when JavaScript loads, which looks like a glitch.
 * - Runs only once per page visit; after that the final number stays.
 * - Reduced-motion visitors get the final number at once, with no counting.
 */
export function useCountUpOnView<TElement extends Element>(target: number, durationMs: number) {
  const elementRef = useRef<TElement>(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const element = elementRef.current;

    if (!element) {
      return undefined;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let frameId = 0;

    function step(startTime: number, now: number) {
      const progress = Math.min((now - startTime) / durationMs, 1);
      setCurrent(Math.round(target * easeOutCubic(progress)));

      if (progress < 1) {
        frameId = requestAnimationFrame((nextNow) => step(startTime, nextNow));
      }
    }

    // Start when half of the number is visible, so the count happens where the eye is.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) {
          return;
        }

        observer.disconnect();

        if (prefersReducedMotion) {
          setCurrent(target);
          return;
        }

        frameId = requestAnimationFrame((now) => step(now, now));
      },
      { threshold: 0.5 }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frameId);
    };
  }, [target, durationMs]);

  return { elementRef, current };
}
