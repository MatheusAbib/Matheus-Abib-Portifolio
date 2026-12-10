import React from 'react';
import Panel from '../../shared/Panel';
import { localized } from './localized';

export default function ProjectExternalLinks({ items, language, platform }) {
  const figma = platform === 'Figma';
  const title = figma ? (language === 'pt' ? 'Design e prototipação' : 'Design and prototyping') : (language === 'pt' ? 'Visualização e análise de dados' : 'Data visualization and analytics');
  return <Panel title={title} className="project-external-links" style={{ '--link-accent': figma ? '#a56f77' : '#a9b18a' }}>
    <ul className="project-external-list">
      {items.map((item, index) => <li key={item.url}><a href={item.url} target="_blank" rel="noopener noreferrer" className="project-external-row">
        <span className="project-external-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
        <span className="project-external-icon"><i className={`bi ${figma ? 'bi-vector-pen' : 'bi-bar-chart'}`} aria-hidden="true" /></span>
        <span className="project-external-name"><strong>{localized(item.title, language)}</strong><span>{platform}</span></span>
        <i className="bi bi-arrow-up-right project-external-arrow" aria-hidden="true" />
      </a></li>)}
    </ul>
  </Panel>;
}