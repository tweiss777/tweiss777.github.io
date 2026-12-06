import type { ExperienceItem } from '../../data/experience';
import type { JSX } from 'react';

type DetailedWorkExperienceProps = {
  work: ExperienceItem;
  titleId: string;
};

export default function DetailedWorkExperience({
  work,
  titleId,
}: DetailedWorkExperienceProps): JSX.Element {
  return (
    <div>
      <header className="flex flex-wrap items-start justify-between gap-5 border-b border-white/[0.08] pb-6">
        <div>
          <h1 id={titleId} className="font-display text-4xl font-medium text-white">
            {work.company}
          </h1>
          <p className="mt-2 text-lg text-cyan">{work.position}</p>
          <p className="mt-1 font-mono text-[13px] text-mist/65">{work.date}</p>
        </div>
        {work.logo && (
          <img
            src={work.logo}
            alt=""
            className="h-16 w-20 rounded-lg bg-white/30 object-contain p-2"
          />
        )}
      </header>

      <div className="mt-6 flex flex-col gap-7">
        {work.details?.length ? (
          work.details.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display text-xl font-medium text-white">{section.heading}</h2>
              <ul className="mt-3 flex list-disc flex-col gap-2 pl-5 text-[15px] leading-6 text-mist/80">
                {section.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ))
        ) : (
          <p className="text-[15px] leading-7 text-mist/80">
            Backend development in a high-reliability operational environment.
          </p>
        )}
      </div>
    </div>
  );
}
