import useDragScroll from '../../hooks/useDragScroll';
import ProjectSkeletonImage from './ProjectSkeletonImage';
import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from '../../hooks/useTranslation';
import Panel from '../shared/Panel';
import Badge, { BadgeGroup } from '../shared/Badge';
import { CATEGORY_KEYS } from './projectData';
import { PROJECT_DETAILS } from './details';
import usePreviewLock from './usePreviewLock';
import ProjectGallery from './sections/ProjectGallery';
import ProjectColorPalette from './sections/ProjectColorPalette';
import ProjectOverview from './sections/ProjectOverview';
import ProjectDetailBlocks from './sections/ProjectDetailBlocks';
import ProjectExternalLinks from './sections/ProjectExternalLinks';
import { groupTechnologies } from './sections/groupTechnologies';
import { localized } from './sections/localized';
import '../../styles/components/project-preview.css';


const SECTION_COLORS = ['#a9b18a', '#d2b66d', '#b87e70', '#a56f77', '#8ba9bb'];

export default function ProjectPreview({ project, onClose }) {
  const { t, language } = useTranslation();
  const ref = useRef(null);
  const navRef = useRef(null);
  const navDrag = useDragScroll();
  const [activeSection, setActiveSection] = useState('');
  const [progress, setProgress] = useState(0);
  const closeRef = useRef(null);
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
  const sections = [...new Set([...order, 'gallery', 'overview', 'technologies'])].filter(id => ['gallery', 'overview', 'technologies'].includes(id) || details[id]?.length);
  usePreviewLock(ref, closeRef, timer);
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
  const heading = (key, index) => <h3 className="project-preview-heading"><span className="project-preview-section-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>{t(`project_detail_${key}`)}</h3>;
  return (
    <dialog ref={ref} data-lenis-prevent className={`project-preview${closing ? ' is-closing' : ''}`} aria-labelledby="project-preview-title" onCancel={event => { event.preventDefault(); close(); }} onClick={event => { if (event.target === event.currentTarget) close(); }}>
      <div className="project-preview-shell">
        <header className="project-preview-header">
          <span>{t('project_detail_header')}</span>
          <span className="project-preview-signature" aria-hidden="true" />
          <button ref={closeRef} type="button" className="project-preview-close" onClick={close} aria-label={t('portfolio_close')}><i className="bi bi-x-lg" aria-hidden="true" /></button>
        </header>
        {sections.length > 1 && <nav ref={navRef} {...navDrag} data-lenis-prevent-touch className="project-preview-nav" aria-label={t('project_detail_header')}>{sections.map((id) => <button key={id} type="button" aria-current={activeSection === id ? 'location' : undefined} className={activeSection === id ? 'active' : undefined} onClick={() => navigate(id)}>{t(`project_detail_${id}`)}</button>)}</nav>}
        <div className="project-preview-progress" role="progressbar" aria-label={t('reading_progress')} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress)}>
          <div className="project-preview-progress-fill" style={{ clipPath: `inset(0 ${100 - progress}% 0 0)` }} />
        </div>
        <div ref={scrollRef} data-lenis-prevent data-lenis-prevent-wheel data-lenis-prevent-touch className="project-preview-scroll">
          <div className="project-preview-main">
            <div className="project-preview-intro">
              <div className="project-preview-identity">
                {logo && failedLogo !== logo && <div className="project-preview-logo-frame"><ProjectSkeletonImage className="project-preview-logo" src={logo} alt="" onError={() => setFailedLogo(logo)} /></div>}
                <div className="project-preview-identity-text">
                  <span className="project-preview-meta"><span>{t(CATEGORY_KEYS[project.category] || 'category_site')}</span><span>{project.stack === 'fullstack' ? 'Full-stack' : 'Front-end'}</span></span>
                  <h2 id="project-preview-title">{title}</h2>
                </div>
              </div>
              <div className="project-preview-links">
                {project.live && <a className="project-preview-primary" href={project.live} target="_blank" rel="noopener noreferrer">{t('project_detail_visit')}<i className="bi bi-arrow-up-right" aria-hidden="true" /></a>}
                {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer"><i className="bi bi-github" aria-hidden="true" />{t('project_detail_repository')}<i className="bi bi-arrow-up-right" aria-hidden="true" /></a>}
              </div>
            </div>
            {sections.map((id, index) => <section key={id} data-project-section={id} className="project-preview-section" style={{ '--section-accent': SECTION_COLORS[index % SECTION_COLORS.length] }}>
              {heading(id, index)}
              {id === 'gallery' ? <ProjectGallery images={images} title={title} projectUrl={project.live} /> : id === 'inspirations' ? <ProjectGallery images={details.inspirations} title={t('project_detail_inspirations')} /> : id === 'overview' ? <ProjectOverview content={details.overview} fallback={t(project.description_key)} language={language} /> : id === 'technologies' ? <Panel title={t('project_detail_technologies')} className="project-preview-tech">
                {technologies.map((group, index) => <div className="project-preview-tech-row" key={index}><span className="project-preview-tech-label"><i className={`bi ${group.icon || 'bi-code-slash'}`} style={{ color: group.color || 'var(--accent-color)' }} aria-hidden="true" />{localized(group.title, language)}</span><BadgeGroup color="var(--preview-badge)">{group.items.map(item => <Badge key={item}>{item}</Badge>)}</BadgeGroup></div>)}
              </Panel> : id === 'palette' ? <ProjectColorPalette groups={details.palette} /> : ['figma_projects', 'powerbi_projects', 'documentation'].includes(id) ? <ProjectExternalLinks items={details[id]} language={language} platform={id === 'documentation' ? 'PDF' : id === 'figma_projects' ? 'Figma' : 'Power BI'} /> : <ProjectDetailBlocks items={details[id]} language={language} />}
            </section>)}
          </div>
        </div>
      </div>
    </dialog>
  );
}
