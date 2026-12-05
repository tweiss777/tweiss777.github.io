import type { ExperienceItem } from '../../../data/experience';
import type { JSX } from 'react';

type ExperienceCardProps = {
  work: ExperienceItem;
  onViewDetails: () => void;
};

export default function ExperienceCard({ work, onViewDetails }: ExperienceCardProps): JSX.Element {
  const hasDetails = Boolean(work.details?.length) || work.highlights.length > 0;

  return (
    <article className="relative pb-9 pl-9">
      <span
        className="absolute -left-[7px] top-2 h-[13px] w-[13px] rounded-full border-2 border-blue bg-ink"
        aria-hidden="true"
      />
      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1.5">
        <h3 className="font-display text-2xl font-medium text-white">{work.position}</h3>
        <div className="text-base text-cyan">@ {work.company}</div>
        <div className="font-mono text-[13px] text-mist/70 sm:ml-auto">{work.date}</div>
      </div>

      {work.highlights.length > 0 && (
        <ul className="mt-3 flex max-w-[820px] list-disc flex-col gap-1.5 pl-[18px] text-[15px] leading-6 text-mist/85">
          {work.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      )}

      {hasDetails && (
        <button
          type="button"
          onClick={onViewDetails}
          className="mt-4 inline-flex min-h-6 items-center gap-1.5 font-mono text-[13px] text-blue transition-colors hover:text-cyan"
        >
          View role details <span aria-hidden="true">→</span>
        </button>
      )}
    </article>
  );
}
