import React from 'react';
import { useTranslation } from '../../hooks/useTranslation';
import ProjectCard from './ProjectCard';
export default function ProjectHighlights({ projects, onOpen }) {
  const { t } = useTranslation();
  return <div className="portfolio-highlights">
    <h3 className="portfolio-block-title">{t('portfolio_highlights')}</h3>
    <div className="portfolio-mosaic">{projects.map(project => <article key={project.id} onClick={() => onOpen(project)}><ProjectCard onOpen={onOpen} project={project} eager /></article>)}</div>
  </div>;
}
