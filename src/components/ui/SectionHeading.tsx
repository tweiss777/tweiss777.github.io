import type { JSX } from 'react';
type SectionHeadingProps = {
  sectionNum: string;
  title: string;
  titleId?: string;
};

export default function SectionHeading({
  sectionNum,
  title,
  titleId,
}: SectionHeadingProps): JSX.Element {
  return (
    <div>
      <div className="section-kicker">{sectionNum}</div>
      <h2 id={titleId} className="section-title">
        {title}
      </h2>
    </div>
  );
}
