import { useLayoutEffect } from 'react';
import { useLenis } from '../../hooks/useLenis';

export default function usePreviewLock(ref, closeRef, timer) {
  const lenis = useLenis();

  useLayoutEffect(() => {
    const dialog = ref.current;
    const clearTimer = () => clearTimeout(timer.current);
    const root = document.documentElement;
    const body = document.body;
    const focused = document.activeElement;
    const x = window.scrollX;
    const y = window.scrollY;
    const rootStyle = root.style.cssText;
    const bodyStyle = body.style.cssText;
    const wasStopped = lenis?.isStopped;
    const gap = window.innerWidth - root.clientWidth;
    const padding = parseFloat(getComputedStyle(body).paddingRight) || 0;

    lenis?.stop();
    root.style.setProperty('overflow', 'hidden', 'important');
    root.style.setProperty('scroll-behavior', 'auto', 'important');
    root.style.overscrollBehavior = 'none';
    Object.assign(body.style, { position: 'fixed', top: `-${y}px`, left: `-${x}px`, width: '100%', boxSizing: 'border-box', paddingRight: `${padding + gap}px`, overflow: 'hidden', overscrollBehavior: 'none' });
    dialog.showModal();
    closeRef.current?.focus({ preventScroll: true });

    const allowNative = event => event.stopPropagation();
    const preventOutside = event => {
      if (!event.composedPath().some(node => node === dialog || node?.classList?.contains('project-gallery-lightbox'))) event.preventDefault();
    };
    dialog.addEventListener('wheel', allowNative);
    dialog.addEventListener('touchmove', allowNative);
    document.addEventListener('wheel', preventOutside, { passive: false, capture: true });
    document.addEventListener('touchmove', preventOutside, { passive: false, capture: true });

    return () => {
      clearTimer();
      document.removeEventListener('wheel', preventOutside, true);
      document.removeEventListener('touchmove', preventOutside, true);
      dialog.removeEventListener('wheel', allowNative);
      dialog.removeEventListener('touchmove', allowNative);
      body.style.cssText = bodyStyle;
      root.style.cssText = rootStyle;
      root.style.setProperty('scroll-behavior', 'auto', 'important');
      dialog.close();
      focused?.focus?.({ preventScroll: true });
      window.scrollTo({ left: x, top: y, behavior: 'instant' });
      lenis?.resize();
      if (lenis && !wasStopped) lenis.start();
      lenis?.scrollTo(y, { immediate: true, force: true });
      root.style.cssText = rootStyle;
    };
  }, [ref, closeRef, timer, lenis]);
}