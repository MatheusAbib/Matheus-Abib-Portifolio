import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from '../../../hooks/useTranslation';
import { localized } from './localized';

export default function ProjectGallery({ images, title, projectUrl }) {
  const { t, language } = useTranslation();
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const lightbox = useRef(null);
  const image = images[index] || images[0];
  const label = localized(image.title, language) || title;
  const move = step => setIndex(current => (current + step + images.length) % images.length);
  useEffect(() => {
    if (expanded) lightbox.current?.showModal();
  }, [expanded]);
  const close = () => { lightbox.current?.close(); setExpanded(false); };
  const keys = event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); move(event.key === 'ArrowLeft' ? -1 : 1); }
  };
  return <div className="project-gallery" onKeyDown={keys}>
    <div className="project-gallery-stage">
      <button type="button" className="project-gallery-image" onClick={() => setExpanded(true)} aria-label={t('project_detail_expand')}><img src={image.src} alt={label} /><i className="bi bi-arrows-fullscreen" aria-hidden="true" /></button>
      <div className="project-gallery-caption"><div><strong>{label}</strong>{image.description && <p>{localized(image.description, language)}</p>}</div><span>{String(index + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}</span></div>
    </div>
    {images.length > 1 && <div className="project-gallery-controls"><button type="button" onClick={() => move(-1)} aria-label={t('portfolio_previous')}><i className="bi bi-chevron-left" /></button><div className="project-gallery-thumbs">{images.map((item, i) => <button key={i} type="button" aria-pressed={i === index} onClick={() => setIndex(i)} aria-label={localized(item.title, language) || `${title} ${i + 1}`}><img src={item.src} alt="" loading="lazy" /></button>)}</div><button type="button" onClick={() => move(1)} aria-label={t('portfolio_next')}><i className="bi bi-chevron-right" /></button></div>}
    {expanded && <dialog ref={lightbox} className="project-gallery-lightbox" onCancel={event => { event.preventDefault(); event.stopPropagation(); close(); }} onClick={event => { if (event.target === event.currentTarget) close(); }} aria-label={label}><div><button type="button" onClick={close} aria-label={t('portfolio_close')}><i className="bi bi-x-lg" /></button>{projectUrl ? <a className="project-gallery-project-link" href={projectUrl} target="_blank" rel="noopener noreferrer" aria-label={t('project_detail_visit')} title={t('project_detail_visit')}><img src={image.src} alt={label} /></a> : <img src={image.src} alt={label} />}{images.length > 1 && <div className="project-gallery-controls"><button type="button" onClick={() => move(-1)} aria-label={t('portfolio_previous')}><i className="bi bi-chevron-left" /></button><span>{index + 1} / {images.length}</span><button type="button" onClick={() => move(1)} aria-label={t('portfolio_next')}><i className="bi bi-chevron-right" /></button></div>}</div></dialog>}
  </div>;
}