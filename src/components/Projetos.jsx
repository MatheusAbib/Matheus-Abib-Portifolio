import React, { useState } from 'react';
import useImageZoom from '../hooks/useImageZoom';
import { useSectionNavigation } from '../hooks/useSectionNavigation';
import { useTranslation } from '../hooks/useTranslation';
import Section from './shared/Section';
import { PROJECTS } from './projects/projectData';
import ProjectFilters from './projects/ProjectFilters';
import ProjectGrid from './projects/ProjectGrid';
import ProjectPreview from './projects/ProjectPreview';
import ProjectCarousel from './projects/ProjectCarousel';


export default function Portfolio() {
  useImageZoom();
  const scrollToSection = useSectionNavigation();
  const { t } = useTranslation();
  const [selected, setSelected] = useState(null);
  const [activeFilter, setActiveFilter] = useState('*');
  const [showAll, setShowAll] = useState(false);
  const [isCollapsing, setIsCollapsing] = useState(false);
  const [view, setViewState] = useState(() => {
    try { return localStorage.getItem('portfolio-project-view') === 'carousel' ? 'carousel' : 'grid'; } catch { return 'grid'; }
  });
  const setView = mode => {
    setViewState(mode);
    try { localStorage.setItem('portfolio-project-view', mode); } catch {}
  };
  const projects = activeFilter === '*' ? PROJECTS : PROJECTS.filter(project => project.filter === activeFilter);
  const canExpand = activeFilter === '*' && projects.length > 6;
  const visibleProjects = canExpand && !showAll ? projects.filter(project => project.featured) : projects;
  const selectFilter = filter => { setActiveFilter(filter); setShowAll(false); };
  return <><Section id="portfolio" className="portfolio-section" titleKey="portfolio_title" afterContent={view === 'carousel' ? <ProjectCarousel key={activeFilter} projects={projects} onOpen={setSelected} /> : null}>
    <ProjectFilters activeFilter={activeFilter} handleFilterClick={selectFilter} totalProjects={projects.length} view={view} setView={setView} />
    {view === 'grid' && <>
      <ProjectGrid projects={visibleProjects} onOpen={setSelected} />
      {canExpand && <div className="portfolio-more">
        <button type="button" className="portfolio-filter" aria-expanded={showAll} disabled={isCollapsing}
          onClick={() => {
            if (!showAll) {
              setShowAll(true);
              return;
            }

            setIsCollapsing(true);

            scrollToSection("portfolio", {
              duration: 1.3,
              easing: t => -(Math.cos(Math.PI * t) - 1) / 2,
              lock: true,
              onComplete: () => {
                setShowAll(false);
                setIsCollapsing(false);
              }
            });
          }}>
          {t(showAll ? 'portfolio_show_less' : 'portfolio_show_all').replace('{count}', String(projects.length))} <i className={`bi bi-chevron-${showAll ? 'up' : 'down'}`} aria-hidden="true" />
        </button>
      </div>}
    </>}
  </Section>{selected && <ProjectPreview project={selected} onClose={() => setSelected(null)} />}</>;
}
