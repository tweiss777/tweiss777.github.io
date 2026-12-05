import { useState } from 'react';
import { experience, type ExperienceItem } from '../../data/experience';
import Dialog from '../ui/Dialog';
import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';
import DetailedWorkExperience from '../DetailedWorkExperience/DetailedWorkExperience';
import ExperienceCard from './Components/ExperienceCard';
import type { JSX } from 'react';

export default function Experience(): JSX.Element {
  const [currentWork, setCurrentWork] = useState<ExperienceItem | null>(null);

  return (
    <section id="experience" className="section-shell" aria-labelledby="experience-title">
      <Reveal>
        <SectionHeading
          sectionNum="03 / experience"
          title="Where I've worked"
          titleId="experience-title"
        />
      </Reveal>

      <div className="ml-2 mt-8 flex flex-col border-l border-blue/30">
        {experience.map((work) => (
          <Reveal key={`${work.company}-${work.date}`}>
            <ExperienceCard work={work} onViewDetails={() => setCurrentWork(work)} />
          </Reveal>
        ))}
      </div>

      {currentWork && (
        <Dialog titleId="experience-dialog-title" onClose={() => setCurrentWork(null)}>
          <DetailedWorkExperience work={currentWork} titleId="experience-dialog-title" />
        </Dialog>
      )}
    </section>
  );
}
