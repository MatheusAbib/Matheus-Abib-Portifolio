import { useEffect } from 'react';
import '../styles/components/image-zoom.css';

const frames = '.portfolio-project-image, .certificate-image, .project-gallery-image, .project-detail-diagram-button, .image-preview-zoom-frame';

export default function useImageZoom() {
  useEffect(() => {
    const media = window.matchMedia('(hover: hover) and (pointer: fine)');
    let active = null;

    const reset = () => {
      if (!active) return;
      active.removeAttribute('data-image-zoom');
      active = null;
    };

    const move = event => {
      if (!media.matches || event.pointerType !== 'mouse' || event.buttons) {
        reset();
        return;
      }
      const frame = event.target instanceof Element ? event.target.closest(frames) : null;
      const slide = frame?.closest('.portfolio-slide');
      if (!frame || (slide && !slide.classList.contains('is-active')) || !frame.querySelector('img:not([hidden])')) {
        reset();
        return;
      }
      if (active !== frame) reset();
      const rect = frame.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = Math.max(0, Math.min(100, (event.clientX - rect.left) / rect.width * 100));
      const y = Math.max(0, Math.min(100, (event.clientY - rect.top) / rect.height * 100));
      frame.style.setProperty('--zoom-x', `${x}%`);
      frame.style.setProperty('--zoom-y', `${y}%`);
      frame.setAttribute('data-image-zoom', frame.closest('.image-preview-modal') ? 'detail' : 'preview');
      active = frame;
    };

    const leave = event => {
      if (active && (!(event.relatedTarget instanceof Node) || !active.contains(event.relatedTarget))) reset();
    };

    document.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerout', leave, { passive: true });
    document.addEventListener('pointercancel', reset);
    window.addEventListener('blur', reset);
    media.addEventListener('change', reset);
    return () => {
      reset();
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerout', leave);
      document.removeEventListener('pointercancel', reset);
      window.removeEventListener('blur', reset);
      media.removeEventListener('change', reset);
    };
  }, []);
}