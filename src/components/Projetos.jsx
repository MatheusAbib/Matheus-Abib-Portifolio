import React, { useState } from 'react';
import useImageZoom from '../hooks/useImageZoom';
import { useTranslation } from '../hooks/useTranslation';
import Section from './shared/Section';
import { PROJECTS } from './projects/projectData';
import ProjectHighlights from './projects/ProjectHighlights';
import ProjectFilters from './projects/ProjectFilters';
import ProjectGrid from './projects/ProjectGrid';
import ProjectPreview from './projects/ProjectPreview';
import ProjectCarousel from './projects/ProjectCarousel';

const featured = [2, 3, 0].map(id => PROJECTS.find(project => project.id === id)).filter(Boolean);

export default function Portfolio() {
  useImageZoom();
  const { t } = useTranslation();
  const [selected, setSelected] = useState(null);
  const [activeFilter, setActiveFilter] = useState('*');
  const [view, setViewState] = useState(() => {
    try { return localStorage.getItem('portfolio-project-view') === 'carousel' ? 'carousel' : 'grid'; } catch { return 'grid'; }
  });
  const setView = mode => {
    setViewState(mode);
    try { localStorage.setItem('portfolio-project-view', mode); } catch {}
  };
  const projects = activeFilter === '*' ? PROJECTS : PROJECTS.filter(project => project.filter === activeFilter);
  return <><Section id="portfolio" className="portfolio-section" titleKey="portfolio_title" afterContent={view === 'carousel' ? <ProjectCarousel key={activeFilter} projects={projects} onOpen={setSelected} /> : null}>
    <ProjectHighlights projects={featured} onOpen={setSelected} />
    <h3 className="portfolio-block-title">{t('portfolio_all_projects')}</h3>
    <ProjectFilters activeFilter={activeFilter} handleFilterClick={setActiveFilter} totalProjects={projects.length} view={view} setView={setView} />
    {view === 'grid' && <ProjectGrid projects={projects} onOpen={setSelected} />}
  </Section>{selected && <ProjectPreview project={selected} onClose={() => setSelected(null)} />}</>;
}