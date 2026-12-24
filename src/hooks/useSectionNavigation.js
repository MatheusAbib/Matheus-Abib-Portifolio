import { useCallback } from 'react';
import { useLenis } from './useLenis';

export function useSectionNavigation() {
  const lenis = useLenis();

  return useCallback((id, options = {}) => {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const element = document.getElementById(id);
        if (!element) return;

        const header = document.getElementById('header');
        const reducedMotion = window.matchMedia(
          '(prefers-reduced-motion: reduce)'
        ).matches;

        if (id === 'skills') {
          const getPosition = () => {
            const heading = element.querySelector('.section-heading') || element;
            const headerBottom = header?.getBoundingClientRect().bottom || 80;

            return Math.max(0,
              heading.getBoundingClientRect().top +
              window.scrollY - headerBottom - 76
            );
          };

          if (lenis) {
            lenis.resize();

            lenis.scrollTo(getPosition(), {
              ...options,
              offset: 0,
              force: true,
              immediate: reducedMotion,
              onComplete: () => {
                requestAnimationFrame(() => {
                  lenis.resize();

                  const finalPosition = getPosition();

                  if (Math.abs(window.scrollY - finalPosition) > 3) {
                    lenis.scrollTo(finalPosition, {
                      immediate: true,
                      force: true
                    });
                  }

                  options.onComplete?.();
                });
              }
            });
          } else {
            window.scrollTo({
              top: getPosition(),
              behavior: reducedMotion ? 'instant' : 'smooth'
            });
          }

          return;
        }

        const offset = id === 'portfolio'
          ? -24
          : (header?.offsetHeight || 80) + 28;

        if (lenis) {
          lenis.resize();
          lenis.scrollTo(element, {
            offset: -offset,
            ...options,
            immediate: reducedMotion
          });
        } else {
          window.scrollTo({
            top: Math.max(0,
              element.getBoundingClientRect().top + window.scrollY - offset
            ),
            behavior: reducedMotion ? 'instant' : 'smooth'
          });
        }
      });
    });
  }, [lenis]);
}