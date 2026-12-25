import useDragScroll from '../../hooks/useDragScroll';
import ProjectSkeletonImage from './ProjectSkeletonImage';
import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from '../../hooks/useTranslation';
import Panel from '../shared/Panel';
import Badge, { BadgeGroup } from '../shared/Badge';
import { CATEGORY_KEYS, PROJECT_ART } from './projectData';
import { PROJECT_DETAILS } from './details';
import usePreviewLock from './usePreviewLock';
import ProjectGallery from './sections/ProjectGallery';
import ProjectColorPalette from './sections/ProjectColorPalette';
import ProjectOverview from './sections/ProjectOverview';
import ProjectDetailBlocks from './sections/ProjectDetailBlocks';
import ProjectExternalLinks from './sections/ProjectExternalLinks';
import { groupTechnologies } from './sections/groupTechnologies';
import { localized } from './sections/localized';



const sectionIcons = {
  gallery: 'bi-images',
  overview: 'bi-info-circle',
  technologies: 'bi-code-slash',
  features: 'bi-list-check',
  technical_group: 'bi-cpu',
  diagrams: 'bi-diagram-3',
  documentation: 'bi-file-earmark-text',
  identity_group: 'bi-palette',
  palette: 'bi-palette',
  identity: 'bi-palette',
  inspirations: 'bi-lightbulb',
  figma_projects: 'bi-bezier2',
  powerbi_projects: 'bi-bar-chart',
  architecture: 'bi-diagram-3',
  database: 'bi-database',
  integrations: 'bi-link-45deg'
};

const sectionIcon = key => sectionIcons[key] || 'bi-card-list';

export default function ProjectPreview({ project, onClose }) {
  const { t, language } = useTranslation();
  const ref = useRef(null);
  const navRef = useRef(null);
  const navDrag = useDragScroll();
  const [activeSection, setActiveSection] = useState('');
  const [progress, setProgress] = useState(0);
  
  const scrollRef = useRef(null);
  const selectedProjectSection = useRef(null);
  const timer = useRef(null);
  const closingRef = useRef(false);
  const [closing, setClosing] = useState(false);
  const details = PROJECT_DETAILS[project.id] || {};
  const title = t(project.title_key);
  const [failedLogo, setFailedLogo] = useState(null);
  const logo = details.logo;
  const technologies = details.technologies?.length ? details.technologies : groupTechnologies(project.tags);
  const images = details.gallery?.length ? details.gallery : [{ src: project.image, title }];
  const order = details.order || ['gallery', 'overview', 'technologies', 'palette', 'features', 'architecture', 'rules', 'requirements', 'stories', 'diagrams', 'database', 'integrations'];
  const originalSections = [...new Set([...order, 'gallery', 'overview', 'technologies'])].filter(id => ['gallery', 'overview', 'technologies'].includes(id) || details[id]?.length);
  const technical = new Set(['architecture', 'technical', 'database', 'security', 'design_patterns', 'solid', 'quality', 'api_documentation', 'game_engine', 'storage']);
  const functional = new Set(['features', 'rules', 'requirements', 'stories', 'profiles', 'care_flow', 'clinical_records', 'stock_management', 'stock_control', 'financial_rules', 'product_modes', 'pricing', 'operation_flow', 'purchase_flow', 'adoption', 'special_cards', 'tournament', 'difficulty', 'formats', 'image_editor', 'reports']);
  const design = new Set(['identity', 'inspirations', 'palette']);
  const groups = new Map();
  originalSections.forEach(id => {
    const group = technical.has(id) ? 'technical_group' : functional.has(id) ? 'features' : design.has(id) ? 'identity_group' : id;
    if (!groups.has(group)) groups.set(group, []);
    groups.get(group).push(id);
  });
  const priority = ['gallery', 'overview', 'technologies', 'figma_projects', 'powerbi_projects', 'features', 'technical_group', 'diagrams', 'documentation', 'identity_group'];
  const sectionGroups = Array.from(groups, ([group, items]) => ({ group, id: items.length === 1 ? items[0] : group, items })).sort((a, b) => {
    const rank = entry => priority.includes(entry.group) ? priority.indexOf(entry.group) : priority.length;
    return rank(a) - rank(b);
  });
  const sections = sectionGroups.map(group => group.id);
  usePreviewLock(ref, timer);
  useEffect(() => {
    const scroll = scrollRef.current;
    const elements = Array.from(scroll.querySelectorAll('[data-project-section]'));
    selectedProjectSection.current = null;
    const release = () => {
      selectedProjectSection.current = null;
    };
    const onKey = event => {
      if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key)) release();
    };
    const update = () => {
      const height = scroll.clientHeight;
      const maximum = Math.max(0, scroll.scrollHeight - height);
      const position = Math.max(0, Math.min(maximum, scroll.scrollTop));
      setProgress(maximum ? position / maximum * 100 : 0);
      if (selectedProjectSection.current !== null) return;
      const first = elements[0]?.dataset.projectSection || '';
      if (!maximum || position <= 0) {
        setActiveSection(first);
        return;
      }
      const gap = Math.min(height * 0.16, 110, maximum / Math.max(1, elements.length - 1));
      const origin = scroll.getBoundingClientRect().top;
      const marker = height * 0.28;
      let current = first;
      let previous = 0;
      for (let i = 1; i < elements.length; i++) {
        const top = elements[i].getBoundingClientRect().top - origin + scroll.scrollTop;
        const latest = maximum - (elements.length - 1 - i) * gap;
        const threshold = Math.min(latest, Math.max(previous + gap, top - marker));
        if (position + 0.5 < threshold) break;
        previous = threshold;
        current = elements[i].dataset.projectSection;
      }
      setActiveSection(current);
    };
    const inputs = ['wheel', 'touchstart', 'pointerdown'];
    inputs.forEach(type => scroll.addEventListener(type, release, { passive: true }));
    window.addEventListener('keydown', onKey);
    const observer = new ResizeObserver(update);
    observer.observe(scroll);
    observer.observe(scroll.firstElementChild);
    scroll.addEventListener('scroll', update, { passive: true });
    update();
    return () => {
      inputs.forEach(type => scroll.removeEventListener(type, release));
      window.removeEventListener('keydown', onKey);
      observer.disconnect();
      scroll.removeEventListener('scroll', update);
    };
  }, [project.id, language]);
  useEffect(() => {
    const nav = navRef.current;
    const button = nav?.querySelector('[aria-current="location"]');
    if (!button) return;
    const bounds = nav.getBoundingClientRect();
    const item = button.getBoundingClientRect();
    if (item.left < bounds.left || item.right > bounds.right) {
      nav.scrollTo({ left: nav.scrollLeft + item.left - bounds.left - (nav.clientWidth - item.width) / 2, behavior: 'instant' });
    }
  }, [activeSection, language]);
  const close = () => {
    if (closingRef.current) return;
    closingRef.current = true;
    setClosing(true);
    timer.current = setTimeout(onClose, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 250);
  };
  const navigate = id => {
    const target = scrollRef.current?.querySelector(`[data-project-section="${id}"]`);
    if (!target) return;
    selectedProjectSection.current = id;
    setActiveSection(id);
    scrollRef.current.scrollTo({ top: target.getBoundingClientRect().top - scrollRef.current.getBoundingClientRect().top + scrollRef.current.scrollTop - 20, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  };
  const heading = key => <h3 className="project-preview-heading"><i className={`bi ${sectionIcon(key)}`} aria-hidden="true" />{t(`project_detail_${key}`)}</h3>;
  return (
    <dialog ref={ref} data-lenis-prevent className={`project-preview${closing ? ' is-closing' : ''}`} aria-labelledby="project-preview-title" onCancel={event => { event.preventDefault(); close(); }} onClick={event => { if (event.target === event.currentTarget) close(); }}>
      <div className="project-preview-shell">
        <header className="project-preview-header">
          <span tabIndex={-1} data-dialog-heading><i className="bi bi-window-stack" aria-hidden="true" />{t('project_detail_header')}</span>
          
          <button type="button" className="project-preview-close" onClick={close} aria-label={t('portfolio_close')}><i className="bi bi-x-lg" aria-hidden="true" /></button>
        </header>
        {sections.length > 1 && <nav ref={navRef} {...navDrag} data-lenis-prevent-touch className="project-preview-nav" aria-label={t('project_detail_header')}>{sections.map((id) => <button key={id} type="button" aria-current={activeSection === id ? 'location' : undefined} className={activeSection === id ? 'active' : undefined} onClick={() => navigate(id)}><i className={`bi ${sectionIcon(id)}`} aria-hidden="true" />{t(`project_detail_${id}`)}</button>)}</nav>}
        <div className="project-preview-progress" role="progressbar" aria-label={t('reading_progress')} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress)}>
          <div className="project-preview-progress-fill" style={{ clipPath: `inset(0 ${100 - progress}% 0 0)` }} />
        </div>
        <div ref={scrollRef} data-lenis-prevent data-lenis-prevent-wheel data-lenis-prevent-touch className="project-preview-scroll">
          <div className="project-preview-main">
            <div className={`project-preview-intro project-art cover-${project.id}`} style={{ "--paper": PROJECT_ART[project.id]?.[0] || "#d0cabc" }}>
              <div className="project-preview-identity">
                {logo && failedLogo !== logo && <div className="project-preview-logo-frame"><ProjectSkeletonImage className="project-preview-logo" src={logo} alt="" onError={() => setFailedLogo(logo)} /></div>}
                <div className="project-preview-identity-text">
                  <span className="project-preview-meta"><span>{t(CATEGORY_KEYS[project.category] || 'category_site')}</span>{project.stack && <span>{project.stack === 'fullstack' ? 'Full-stack' : 'Front-end'}</span>}</span>
                  <h2 id="project-preview-title">{title}</h2>
                </div>
              </div>
              <div className="project-preview-links">
                {project.live && <a className="project-preview-primary" href={project.live} target="_blank" rel="noopener noreferrer">{t('project_detail_visit')}<i className="bi bi-arrow-up-right" aria-hidden="true" /></a>}
                {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer"><i className="bi bi-github" aria-hidden="true" />{t('project_detail_repository')}<i className="bi bi-arrow-up-right" aria-hidden="true" /></a>}
              </div>
            </div>
            {sectionGroups.map(({ id, items }) => <section key={id} data-project-section={id} className="project-preview-section">
              {heading(id)}
              {items.map(item => <div className="project-preview-subsection" key={item}>
                {items.length > 1 && item !== id && <h4 className="project-preview-subheading">{t(`project_detail_${item}`)}</h4>}
                {item === 'gallery' ? <ProjectGallery images={images} title={title} projectUrl={project.live} /> : item === 'inspirations' ? <ProjectGallery images={details.inspirations} title={t('project_detail_inspirations')} /> : item === 'overview' ? <ProjectOverview content={details.overview} fallback={t(project.description_key)} language={language} /> : item === 'technologies' ? <Panel showHeader={false} className="project-preview-tech">
                  {technologies.map((group, i) => <div className="project-preview-tech-row" key={i}><span className="project-preview-tech-label"><i className={`bi ${group.icon || 'bi-code-slash'}`} style={{ color: group.color || 'var(--accent-color)' }} aria-hidden="true" />{localized(group.title, language)}</span><BadgeGroup color="var(--preview-badge)">{group.items.map(technology => <Badge key={technology}>{technology}</Badge>)}</BadgeGroup></div>)}
                </Panel> : item === 'palette' ? <ProjectColorPalette groups={details.palette} /> : ['figma_projects', 'powerbi_projects', 'documentation'].includes(item) ? <ProjectExternalLinks items={details[item]} language={language} platform={item === 'documentation' ? 'PDF' : item === 'figma_projects' ? 'Figma' : 'Power BI'} /> : <ProjectDetailBlocks items={details[item]} language={language} />}
              </div>)}
            </section>)}
          </div>
        </div>
      </div>
    </dialog>
  );
}
