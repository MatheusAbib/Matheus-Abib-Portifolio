import React from 'react';
import { localized } from './localized';

export default function ProjectOverview({ content, fallback, language }) {
  const blocks = Array.isArray(content) ? content : [{ description: content || fallback }];
  return <div className="project-overview">{blocks.map((block, index) => <article key={index}>{block.title && <h4>{localized(block.title, language)}</h4>}{block.description && <p>{localized(block.description, language)}</p>}{block.items?.length > 0 && <ul>{block.items.map((item, i) => <li key={i}>{localized(item, language)}</li>)}</ul>}</article>)}</div>;
}