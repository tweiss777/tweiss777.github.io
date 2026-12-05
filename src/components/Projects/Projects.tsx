import { projects } from '../../data/projects';
import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';
import ProjectCard from './Components/ProjectCard';
import type { JSX } from 'react';

export default function Projects(): JSX.Element {
  return (
    <section id="projects" className="section-shell" aria-labelledby="projects-title">
      <Reveal>
        <SectionHeading
          sectionNum="04 / projects"
          title="Things I've built"
          titleId="projects-title"
        />
      </Reveal>
      <Reveal className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </Reveal>
    </section>
  );
}
