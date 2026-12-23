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
        const offset = (id === 'portfolio' ? -24 : (header?.offsetHeight || 80) + 28);
        const reducedMotion = window.matchMedia(
          '(prefers-reduced-motion: reduce)'
        ).matches;

        if (lenis) {
          lenis.resize();
          lenis.scrollTo(element, {
            offset: -offset,
            ...options,
            immediate: reducedMotion
          });
        } else {
          const top = element.getBoundingClientRect().top + window.scrollY - offset;

          window.scrollTo({
            top: Math.max(0, top),
            behavior: reducedMotion ? 'instant' : 'smooth'
          });
        }
      });
    });
  }, [lenis]);
}