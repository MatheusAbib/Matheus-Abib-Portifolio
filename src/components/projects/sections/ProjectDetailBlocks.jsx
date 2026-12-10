import React from 'react';
import { localized } from './localized';

export default function ProjectDetailBlocks({ items, language }) {
  return <div className="project-preview-detail-grid">{items.map((item, index) => <article key={index} className="project-preview-detail"><span className="project-preview-detail-number">{String(index + 1).padStart(2, '0')}</span><div><h4>{localized(item.title, language)}</h4>{item.description && <p>{localized(item.description, language)}</p>}{item.src && <a href={item.src} target="_blank" rel="noopener noreferrer"><img className="project-detail-diagram" src={item.src} alt={localized(item.title, language)} loading="lazy" /></a>}{item.items?.length > 0 && <ul>{item.items.map((entry, i) => <li key={i}>{localized(entry, language)}</li>)}</ul>}</div></article>)}</div>;
}