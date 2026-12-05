import type { Project } from '../../../data/projects';
import Icon from '../../ui/Icon';
import type { JSX } from 'react';

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps): JSX.Element {
  return (
    <article className="surface-card flex flex-col gap-3 p-6 transition-colors hover:border-blue/40">
      <div className="flex items-center justify-between gap-3">
        <Icon name="folder" className="h-[22px] w-[22px] text-violet" />
        <div className="flex gap-3.5 text-sm">
          {project.repo && (
            <a
              href={project.repo}
              target="_blank"
              rel="noreferrer"
              className="text-cyan transition-colors hover:text-white"
              aria-label={`${project.title} source code`}
            >
              Code <span aria-hidden="true">↗</span>
            </a>
          )}
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="text-cyan transition-colors hover:text-white"
              aria-label={`${project.title} live site`}
            >
              Live <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </div>
      <h3 className="font-display text-xl font-medium text-white">{project.title}</h3>
      <p className="text-[15px] leading-6 text-mist/80">{project.description}</p>
      <ul className="mt-auto flex flex-wrap gap-1.5 pt-1.5" role="list">
        {project.tags.map((tag) => (
          <li key={tag} className="chip px-2.5 py-[3px] text-xs">
            {tag}
          </li>
        ))}
      </ul>
    </article>
  );
}
