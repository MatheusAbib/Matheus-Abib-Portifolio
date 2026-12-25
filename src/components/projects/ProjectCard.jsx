import React from 'react';
import { useTranslation } from '../../hooks/useTranslation';
import { CATEGORY_KEYS, PROJECT_ART } from './projectData';



export default function ProjectCard({project,isActive=true,eager=false,onOpen}){
  const {t,language}=useTranslation();
  const title=t(project.title_key).split(/ [—-] /)[0];
  const [tone,extra,primary]=PROJECT_ART[project.id]||['#d0cabc'];
  const asset=extra?'/assets/img/portfolio/'+extra:project.image;
  const main=primary?'/assets/img/portfolio/'+primary:project.image;
  return <button type="button" className="work-link" tabIndex={isActive?0:-1}
    aria-label={t('portfolio_explore')+' '+title}
    onClick={event=>{if(isActive){event.stopPropagation();onOpen(project)}}}>
    <span className={'cover project-art cover-'+project.id} style={{'--paper':tone}}>
      <img className="screen" src={main} alt="" loading={eager?'eager':'lazy'} decoding="async"
        onError={e=>{if(main!==project.image && e.currentTarget.getAttribute('src')!==project.image)e.currentTarget.src=project.image}}/>
      {extra && <img className="inset-shot" alt="" loading="lazy" decoding="async" src={asset} onError={e=>{e.currentTarget.hidden=true}}/>}
    </span>
    <span className="work-caption"><strong>{title}</strong>
      {project.featured && (
        <span className="work-featured">
          <i className="bi bi-star-fill" aria-hidden="true"/>
          {language === 'en' ? 'Featured' : 'Destaque'}
        </span>
      )}<span className="work-meta">
  <span className="work-category">
    {t(CATEGORY_KEYS[project.category] || 'category_site')}
  </span>
  {project.stack && (
    <span className={`work-stack work-stack-${project.stack}`}>
      {project.stack === 'fullstack' ? 'Full Stack' : 'Front-end'}
    </span>
  )}
  {project.year && (
    <span className="work-year">{project.year}</span>
  )}
</span><i className="bi bi-arrow-up-right" aria-hidden="true"/></span>
  </button>;
}
