import React, { useState } from 'react';
import { useTranslation } from '../../hooks/useTranslation';
import Badge, { BadgeGroup } from '../shared/Badge';
import { CATEGORY_KEYS } from './projectData';

export default function ProjectCard({ project, isActive = true, eager = false }) {
  const { t } = useTranslation();
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  return (
<div className="portfolio-slide-inner">
                  <div className="portfolio-project-visual">
                    <div className="portfolio-project-image">
                      {!loaded && (
                        <div className="image-loader">
                          <div className="loader-spinner"></div>
                        </div>
                      )}

                      {failed ? <span className="portfolio-image-error">{t('portfolio_image_error')}</span> : <img
                        src={project.image}
                        alt={t(project.title_key)}
                        className={
                          loaded
                            ? 'loaded'
                            : 'loading'
                        }
                        loading={eager ? 'eager' : 'lazy'}
                        onLoad={() => setLoaded(true)}
                        onError={() => { setLoaded(true); setFailed(true); }}
                      />} 
                    </div>

                    {project.featured && (
                      <span className="portfolio-featured-label">
                        <i className="bi bi-star-fill"></i>
                        {t('portfolio_featured')}
                      </span>
                    )}
                  </div>

                  <div className="portfolio-project-details">
                    <div className="portfolio-project-meta">
                      <span className="portfolio-project-category">
                        <span className="portfolio-category-dot"></span>
                        {t(
                          CATEGORY_KEYS[project.category] ||
                          'category_site'
                        )}
                      </span>

                      <span className="portfolio-project-stack">
                        <i className="bi bi-code-slash"></i>
                        {project.stack === 'fullstack'
                          ? 'Full Stack'
                          : 'Front-end'}
                      </span>
                    </div>

                    <h3 className="portfolio-project-title">
                      {t(project.title_key)}
                    </h3>

                    <p className="portfolio-project-description">
                      {t(project.description_key)}
                    </p>

                    <BadgeGroup className="portfolio-project-tags" color="var(--project-badge-color)">
                      {project.tags.map((tag) => (
                        <Badge key={tag}>{tag}</Badge>
                      ))}
                    </BadgeGroup>

                    <div className="portfolio-project-actions">
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="portfolio-project-button portfolio-project-button-primary"
                          tabIndex={isActive ? 0 : -1}
                          onClick={(event) => event.stopPropagation()}
                        >
                          <span>{t('portfolio_visit')}</span>
                          <i className="bi bi-arrow-up-right"></i>
                        </a>
                      )}

                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="portfolio-project-button portfolio-project-button-secondary"
                          tabIndex={isActive ? 0 : -1}
                          onClick={(event) => event.stopPropagation()}
                        >
                          <i className="bi bi-github"></i>
                          <span>GitHub</span>
                          <i className="bi bi-arrow-up-right"></i>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
  );
}