import React from 'react';
import ProjectCard from './ProjectCard';
export default function ProjectGrid({ projects, onOpen }) {
  return <div className="portfolio-grid">{projects.map(project => <article key={project.id} onClick={() => onOpen(project)}><ProjectCard onOpen={onOpen} project={project} /></article>)}</div>;
}
