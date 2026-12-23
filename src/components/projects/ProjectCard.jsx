import React, { useState } from 'react';
import { useTranslation } from '../../hooks/useTranslation';
import Badge, { BadgeGroup } from '../shared/Badge';
import Panel from '../shared/Panel';
import { CATEGORY_KEYS } from './projectData';

export default function ProjectCard({ project, isActive = true, eager = false, onOpen }) {
  const { t } = useTranslation();
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const title = t(project.title_key);
  const category = t(CATEGORY_KEYS[project.category] || 'category_site');
  return (
    <Panel className="portfolio-slide-inner" headerAction={project.featured ? <span className="portfolio-featured-badge"><i className="bi bi-star-fill" aria-hidden="true" />{t('portfolio_featured')}</span> : null} title={project.stack ? `${category} · ${project.stack === 'fullstack' ? 'Full-stack' : 'Front-end'}` : category}>
      <div className="portfolio-card-body">
        <div className="portfolio-project-visual">
          <div className="portfolio-project-image">
            {!loaded && <div className="image-loader"><div className="loader-spinner" /></div>}
            {failed ? <span className="portfolio-image-error">{t('portfolio_image_error')}</span> : <img src={project.image} alt={title} className={loaded ? 'loaded' : 'loading'} loading={eager ? 'eager' : 'lazy'} onLoad={() => setLoaded(true)} onError={() => { setLoaded(true); setFailed(true); }} />}
          </div>
        </div>
        <div className="portfolio-project-details">
          <h3 className="portfolio-project-title">{title}</h3>
          <BadgeGroup className="portfolio-project-tags" color="var(--project-badge-color)">
            {project.tags.slice(0, 4).map(tag => <Badge key={tag}>{tag}</Badge>)}
            {project.tags.length > 4 && <Badge>+{project.tags.length - 4}</Badge>}
          </BadgeGroup>
          <div className="portfolio-project-actions">
            <button type="button" className="portfolio-project-open" tabIndex={isActive ? 0 : -1} aria-label={`${t('portfolio_explore')}: ${title}`} onClick={event => { if (isActive) { event.stopPropagation(); onOpen(project); } }}>
              <span>{t('portfolio_explore')}</span><i className="bi bi-arrow-right" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </Panel>
  );
}
