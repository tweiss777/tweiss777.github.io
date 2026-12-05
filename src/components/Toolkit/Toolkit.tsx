import { toolkit } from '../../data/toolkit';
import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';
import ToolkitCard from './ToolkitCard';

export default function Toolkit() {
  return (
    <section id="toolkit" className="section-shell" aria-labelledby="toolkit-title">
      <Reveal>
        <SectionHeading sectionNum="01 / toolkit" title="What I work with" titleId="toolkit-title" />
      </Reveal>
      <Reveal className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {toolkit.map((group) => (
          <ToolkitCard key={group.title} group={group} />
        ))}
      </Reveal>
    </section>
  );
}
