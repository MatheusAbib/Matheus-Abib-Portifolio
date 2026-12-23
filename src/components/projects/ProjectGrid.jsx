import React from 'react';
import ProjectCard from './ProjectCard';
export default function ProjectGrid({ projects, onOpen }) {
  return <div className="work-grid">{projects.map(project => <article key={project.id}><ProjectCard onOpen={onOpen} project={project} /></article>)}</div>;
}

