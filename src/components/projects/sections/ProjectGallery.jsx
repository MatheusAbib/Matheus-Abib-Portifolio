import useDragScroll from '../../../hooks/useDragScroll';
import ProjectSkeletonImage from '../ProjectSkeletonImage';
import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from '../../../hooks/useTranslation';
import { localized } from './localized';
import ImagePreviewModal from '../../shared/ImagePreviewModal';

export default function ProjectGallery({ images, title, projectUrl }) {
  const { t, language } = useTranslation();
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const thumbsRef = useRef(null);
  const thumbsDrag = useDragScroll();
  const imageDrag = useDragScroll(step => setIndex(current => (current + step + images.length) % images.length));

  useEffect(() => {
    const container = thumbsRef.current;
    const selected = container?.children[index];

    if (!container || !selected) return;

    const containerRect = container.getBoundingClientRect();
    const selectedRect = selected.getBoundingClientRect();
    const padding = 3;

    let offset = 0;

    if (selectedRect.right > containerRect.right - padding) {
      offset = selectedRect.right - containerRect.right + padding;
    } else if (selectedRect.left < containerRect.left + padding) {
      offset = selectedRect.left - containerRect.left - padding;
    }

    if (offset !== 0) {
      container.scrollBy({
        left: offset,
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'instant'
          : 'smooth'
      });
    }
  }, [index]);
  const image = images[index] || images[0];
  const label = localized(image.title, language) || title;
  const move = step => setIndex(current => (current + step + images.length) % images.length);
  const keys = event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); move(event.key === 'ArrowLeft' ? -1 : 1); }
  };
  return <div className="project-gallery" onKeyDown={keys}>
    <div className="project-gallery-stage">
      <button type="button" className="project-gallery-image" {...imageDrag} onClick={() => setExpanded(true)} aria-label={t('project_detail_expand')}><ProjectSkeletonImage src={image.src} alt={label} /><i className="bi bi-arrows-fullscreen" aria-hidden="true" /></button>
      <div className="project-gallery-caption"><div><strong>{label}</strong>{image.description && <p>{localized(image.description, language)}</p>}</div><span>{String(index + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}</span></div>
    </div>
    {images.length > 1 && <div className="project-gallery-controls"><button type="button" onClick={() => move(-1)} aria-label={t('portfolio_previous')}><i className="bi bi-chevron-left" /></button><div className="project-gallery-thumbs" ref={thumbsRef} {...thumbsDrag} data-lenis-prevent-touch>{images.map((item, i) => <button key={i} type="button" aria-pressed={i === index} onClick={() => setIndex(i)} aria-label={localized(item.title, language) || `${title} ${i + 1}`}><ProjectSkeletonImage src={item.src} alt="" loading="lazy" /></button>)}</div><button type="button" onClick={() => move(1)} aria-label={t('portfolio_next')}><i className="bi bi-chevron-right" /></button></div>}
    {expanded && <ImagePreviewModal nested title={t('gallery_preview_title')} closeLabel={t('portfolio_close')} onClose={() => setExpanded(false)} infoTitle={label} subtitle={title} href={projectUrl} linkLabel={t('project_detail_visit')} controls={images.length > 1 && <div className="project-gallery-controls"><button type="button" onClick={() => move(-1)} aria-label={t('portfolio_previous')}><i className="bi bi-chevron-left" aria-hidden="true" /></button><span>{index + 1} / {images.length}</span><button type="button" onClick={() => move(1)} aria-label={t('portfolio_next')}><i className="bi bi-chevron-right" aria-hidden="true" /></button></div>}>
      {projectUrl ? <a className="project-gallery-project-link" href={projectUrl} target="_blank" rel="noopener noreferrer" aria-label={t('project_detail_visit')} title={t('project_detail_visit')}><ProjectSkeletonImage className="image-preview-modal-image" src={image.src} alt={label} /></a> : <ProjectSkeletonImage className="image-preview-modal-image" src={image.src} alt={label} />}
    </ImagePreviewModal>}
  </div>;
}
