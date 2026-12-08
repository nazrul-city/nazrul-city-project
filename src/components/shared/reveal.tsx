'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

type TRevealPhase = 'idle' | 'waiting' | 'visible';

type TRevealProps = {
  children: ReactNode;
  className?: string;
};

/** Start the animation a little after the element enters, so it plays where the eye is. */
const REVEAL_ROOT_MARGIN = '0px 0px -10% 0px';

/**
 * Fades its children up once, the first time they scroll into view.
 *
 * - Server HTML is fully visible, so content still shows if JavaScript fails.
 * - Content already on screen when the page loads stays still (no flash).
 * - Styles live in globals.css (`[data-reveal]`), reusing the shared motion tokens.
 */
export function Reveal({ children, className }: Readonly<TRevealProps>) {
  const elementRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<TRevealPhase>('idle');

  useEffect(() => {
    const element = elementRef.current;

    if (!element) {
      return undefined;
    }

    let isFirstCheck = true;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) {
          return;
        }

        if (isFirstCheck) {
          isFirstCheck = false;

          // Already visible on load: leave it as is.
          if (entry.isIntersecting) {
            observer.disconnect();
            return;
          }

          setPhase('waiting');
          return;
        }

        if (entry.isIntersecting) {
          setPhase('visible');
          observer.disconnect();
        }
      },
      { rootMargin: REVEAL_ROOT_MARGIN }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={elementRef} data-reveal={phase} className={className}>
      {children}
    </div>
  );
}
