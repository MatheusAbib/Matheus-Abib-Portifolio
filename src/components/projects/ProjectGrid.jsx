import React from 'react';
import ProjectCard from './ProjectCard';
export default function ProjectGrid({ projects }) {
  return <div className="portfolio-grid">{projects.map(project => <article key={project.id}><ProjectCard project={project} /></article>)}</div>;
}