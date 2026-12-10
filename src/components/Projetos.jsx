import React, { useState } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import Section from './shared/Section';
import { PROJECTS } from './projects/projectData';
import ProjectHighlights from './projects/ProjectHighlights';
import ProjectFilters from './projects/ProjectFilters';
import ProjectGrid from './projects/ProjectGrid';
import ProjectCarousel from './projects/ProjectCarousel';

const featured = [2, 3, 0].map(id => PROJECTS.find(project => project.id === id)).filter(Boolean);

export default function Portfolio() {
  const { t } = useTranslation();
  const [activeFilter, setActiveFilter] = useState('*');
  const [view, setViewState] = useState(() => {
    try { return localStorage.getItem('portfolio-project-view') === 'carousel' ? 'carousel' : 'grid'; } catch { return 'grid'; }
  });
  const setView = mode => {
    setViewState(mode);
    try { localStorage.setItem('portfolio-project-view', mode); } catch {}
  };
  const projects = activeFilter === '*' ? PROJECTS : PROJECTS.filter(project => project.filter === activeFilter);
  return <Section id="portfolio" className="portfolio-section" titleKey="portfolio_title" afterContent={view === 'carousel' ? <ProjectCarousel key={activeFilter} projects={projects} /> : null}>
    <ProjectHighlights projects={featured} />
    <h3 className="portfolio-block-title">{t('portfolio_all_projects')}</h3>
    <ProjectFilters activeFilter={activeFilter} handleFilterClick={setActiveFilter} totalProjects={projects.length} view={view} setView={setView} />
    {view === 'grid' && <ProjectGrid projects={projects} />}
  </Section>;
}