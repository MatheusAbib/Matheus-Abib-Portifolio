import ProjectSkeletonImage from '../ProjectSkeletonImage';
import { useTranslation } from '../../../hooks/useTranslation';
import React, { useState } from 'react';
import { localized } from './localized';
import ImagePreviewModal from '../../shared/ImagePreviewModal';

export default function ProjectDetailBlocks({ items, language }) {
  const { t } = useTranslation();
  const [selected, setSelected] = useState(null);

  return (
    <div className="project-preview-detail-grid">
      {items.map((item, index) => (
        <article key={index} className="project-preview-detail">
          <span className="project-preview-detail-number">
            {String(index + 1).padStart(2, '0')}
          </span>

          <div>
            <h4>{localized(item.title, language)}</h4>

            {item.description && (
              <p>{localized(item.description, language)}</p>
            )}

            {item.href && (
              <a href={item.href} target="_blank" rel="noopener noreferrer">
                {t('diagram_open_pdf')}
                {' '}
                <i className="bi bi-arrow-up-right" aria-hidden="true" />
              </a>
            )}

            {item.src && (
              <button
                type="button"
                className="project-detail-diagram-button"
                onClick={() => setSelected(item)}
                aria-label={`${t('diagram_expand')} ${localized(item.title, language)}`}
              >
                <ProjectSkeletonImage
                  className="project-detail-diagram"
                  src={item.src}
                  alt={localized(item.title, language)}
                  loading="lazy"
                />
                <i className="bi bi-arrows-fullscreen" aria-hidden="true" />
              </button>
            )}

            {item.items?.length > 0 && (
              <ul>
                {item.items.map((entry, i) => (
                  <li key={i}>{localized(entry, language)}</li>
                ))}
              </ul>
            )}
          </div>
        </article>
      ))}

      {selected && (
        <ImagePreviewModal
          nested
          title={t('diagram_preview_title')}
          closeLabel={t('diagram_close')}
          onClose={() => setSelected(null)}
          infoTitle={localized(selected.title, language)}
          subtitle={selected.description ? localized(selected.description, language) : undefined}
          href={selected.src}
          linkLabel={t('diagram_open_original')}
        >
          <ProjectSkeletonImage
            className="image-preview-modal-image"
            src={selected.src}
            alt={localized(selected.title, language)}
          />
        </ImagePreviewModal>
      )}
    </div>
  );
}
