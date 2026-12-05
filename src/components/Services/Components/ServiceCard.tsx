import type { JSX } from 'react';
type ServiceCardProps = {
  index: number;
  title: string;
  description: string;
  bullets?: string[];
};

export default function ServiceCard({
  index,
  title,
  description,
  bullets,
}: ServiceCardProps): JSX.Element {
  return (
    <article className="flex flex-col gap-2.5 bg-panel p-7">
      <div className="font-mono text-[13px] text-violet">{String(index).padStart(2, '0')}</div>
      <h3 className="font-display text-xl font-medium text-white">{title}</h3>
      <p className="text-[15px] leading-6 text-mist/80">{description}</p>
      {bullets && bullets.length > 0 && (
        <ul className="mt-1 flex list-disc flex-col gap-1 pl-4 text-sm leading-6 text-mist/65">
          {bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      )}
    </article>
  );
}
