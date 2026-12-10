import React from 'react';
import { useTranslation } from '../../hooks/useTranslation';
import { FILTERS } from './projectData';
export default function ProjectFilters({ activeFilter, handleFilterClick, totalProjects, view, setView }) {
  const { t } = useTranslation();
  return (
      <div className="portfolio-controls">
        <div className="portfolio-controls-left">
          <div className="portfolio-filters" role="group">
            {FILTERS.map((filter) => (
              <button
                key={filter.key}
                type="button"
                className={`portfolio-filter ${activeFilter === filter.key ? 'filter-active' : ''
                  }`}
                onClick={() => handleFilterClick(filter.key)}
                aria-pressed={activeFilter === filter.key}
              >
                {t(filter.label)}
              </button>
            ))}
          </div>

          <span className="projects-count">
            {totalProjects} {t('projects_count')}
          </span>
        </div>

        <div className="portfolio-view-actions">
          <div className="portfolio-view-toggle" role="group" aria-label={t('portfolio_view')}>
            {[ ['carousel', 'bi-collection'], ['grid', 'bi-grid-3x3-gap'] ].map(([mode, icon]) => <button key={mode} type="button" aria-pressed={view === mode} aria-label={t(`portfolio_${mode}`)} title={t(`portfolio_${mode}`)} onClick={() => setView(mode)}><i className={`bi ${icon}`} aria-hidden="true" /></button>)}
          </div>
        <a
          href="https://github.com/MatheusAbib"
          target="_blank"
          rel="noopener noreferrer"
          className="github-badge"
        >
          <i className="bi bi-github"></i>
          <span>{t('see_more_github')}</span>
          <i className="bi bi-arrow-up-right"></i>
        </a>
        </div>
      </div>
  );
}