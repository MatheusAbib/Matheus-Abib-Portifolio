import React from 'react';
import { useTranslation } from '../../hooks/useTranslation';
import { CATEGORY_KEYS } from './projectData';

const art={
  9:['#b9c9a6','florenza/identificacao.webp'],
  15:['#dfb69e','imperatore/login.webp','imperatore/insumos.webp'],
  3:['#a5cfcc','desfumo/acompanhamento-pessoal.webp'],
  2:['#c1c7de','organizador-arquivos/login02.png'],11:['#b5a2cd','uno/partida.png'],0:['#dfc58d'],6:['#adbfd0'],1:['#e1b29d'],
  8:['#edd0c8','gataria/catalogo.png'],7:['#c48168','yummy-lamen/cardapio.png'],10:['#b4c7af'],12:['#acaccd','tocador-de-musica/album.png'],14:['#d3c5ac']
};

export default function ProjectCard({project,isActive=true,eager=false,onOpen}){
  const {t,language}=useTranslation();
  const title=t(project.title_key).split(/ [—-] /)[0];
  const [tone,extra,primary]=art[project.id]||['#d0cabc'];
  const asset=extra?'/assets/img/portfolio/'+extra:project.image;
  const main=primary?'/assets/img/portfolio/'+primary:project.image;
  return <button type="button" className="work-link" tabIndex={isActive?0:-1}
    aria-label={t('portfolio_explore')+' '+title}
    onClick={event=>{if(isActive){event.stopPropagation();onOpen(project)}}}>
    <span className={'cover cover-'+project.id} style={{'--paper':tone}}>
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
