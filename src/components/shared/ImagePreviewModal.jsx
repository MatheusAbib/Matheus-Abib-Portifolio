import React, { useLayoutEffect, useEffect, useRef, useState, useId } from 'react';

export default function ImagePreviewModal({ title, closeLabel, onClose, children, infoTitle, subtitle, href, linkLabel, controls, nested = false }) {
  const dialog = useRef(null);
  const timer = useRef(null);
  const closingRef = useRef(false);
  const [closing, setClosing] = useState(false);
  const id = useId();

  useLayoutEffect(() => {
    const element = dialog.current;
    const focused = document.activeElement;
    const previous = document.body.style.overflow;
    if (!nested) document.body.style.overflow = 'hidden';
    element.showModal();
    element.querySelector('[data-dialog-heading]')?.focus({ preventScroll: true });
    return () => {
      element.close();
      if (!nested) document.body.style.overflow = previous;
      focused?.focus?.({ preventScroll: true });
    };
  }, [nested]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const close = () => {
    if (closingRef.current) return;
    closingRef.current = true;
    setClosing(true);
    timer.current = setTimeout(onClose, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 180);
  };

  return (
    <dialog ref={dialog} data-lenis-prevent className={`image-preview-modal${nested ? ' project-gallery-lightbox' : ''}${closing ? ' is-closing' : ''}`} aria-labelledby={id} onCancel={event => { event.preventDefault(); event.stopPropagation(); close(); }} onClick={event => { event.stopPropagation(); if (event.target === event.currentTarget) close(); }}>
      <div className="image-preview-modal-inner">
        <header className="image-preview-modal-header">
          <h3 id={id} tabIndex={-1} data-dialog-heading>{title}</h3>
          <div className="image-preview-modal-actions">
            <span className="image-preview-modal-signature" aria-hidden="true" />
            <button type="button" onClick={close} aria-label={closeLabel}><i className="bi bi-x-lg" aria-hidden="true" /></button>
          </div>
        </header>
        <div className="image-preview-modal-viewer"><div className="image-preview-zoom-frame">{children}</div></div>
        {controls && <div className="image-preview-modal-controls">{controls}</div>}
        <footer className="image-preview-modal-footer">
          <div className="image-preview-modal-info">
            <h4>{infoTitle}</h4>
            {subtitle && <p>{subtitle}</p>}
          </div>
          {href && <a href={href} target="_blank" rel="noopener noreferrer"><i className="bi bi-box-arrow-up-right" aria-hidden="true" />{linkLabel}</a>}
        </footer>
      </div>
    </dialog>
  );
}