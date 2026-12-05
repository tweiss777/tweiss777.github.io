import Icon from '../ui/Icon';
import Reveal from '../ui/Reveal';
import SocialLinks from '../ui/SocialLinks';
import type { JSX } from 'react';

const résuméUrl = 'https://drive.google.com/uc?export=download&id=1LLvmJJiBMGUD4teuvr6MNZJzjyaiectd';
const stack = ['React', 'Node.js', 'TypeScript', 'AWS'];
const building = ['Applications', 'AI integrations'];

export default function About(): JSX.Element {
  return (
    <section
      id="about"
      className="section-shell flex scroll-mt-[88px] flex-wrap items-center gap-12 pb-24 pt-16 md:pt-28"
      aria-labelledby="about-title"
    >
      <Reveal className="min-w-0 flex-[999_1_520px]">
        <div className="flex flex-col gap-[22px]">
          <div className="inline-flex items-center gap-2.5 font-mono text-sm text-cyan">
            <span className="h-2 w-2 rounded-full bg-cyan" aria-hidden="true" />
            Full Stack Engineer · React · Node.js · AWS
          </div>
          <h1
            id="about-title"
            className="font-display text-[clamp(4rem,10vw,6rem)] font-semibold leading-[0.95] tracking-[-1px] text-white"
          >
            Tal Weiss
          </h1>
          <p className="font-display text-[clamp(1.5rem,3vw,1.625rem)] leading-[1.35] text-violet">
            I build scalable web apps and the cloud systems behind them.
          </p>
          <p className="max-w-[600px] text-[17px] leading-[1.7] text-mist/85">
            Full-stack engineer with 5 years of experience helping startups and growing teams design
            and build high-performance web applications. I turn complex business requirements into
            clean, intuitive user experiences and reliable, cloud-native systems.
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <a href="#projects" className="button-primary">
              View projects
              <Icon name="arrow-up-right" className="h-[18px] w-[18px]" />
            </a>
            <a href={résuméUrl} target="_blank" rel="noreferrer" className="button-secondary">
              <Icon name="download" className="h-[18px] w-[18px]" />
              Résumé
            </a>
            <SocialLinks />
          </div>
        </div>
      </Reveal>

      <Reveal className="surface-card min-w-0 flex-[1_1_340px] overflow-hidden font-mono text-sm leading-[1.8] shadow-window">
        <div className="flex gap-2 border-b border-white/[0.08] px-4 py-3" aria-hidden="true">
          <span className="h-[11px] w-[11px] rounded-full bg-white/15" />
          <span className="h-[11px] w-[11px] rounded-full bg-white/15" />
          <span className="h-[11px] w-[11px] rounded-full bg-white/15" />
          <span className="ml-2 text-xs text-mist/60">about.ts</span>
        </div>
        <pre className="overflow-x-auto p-[18px_22px] text-mist">
          <code>
            <span className="text-violet">const</span> tal = {'{'}
            {'\n'} role: <span className="text-cyan">&quot;Full Stack Engineer&quot;</span>,{'\n'}{' '}
            experience: <span className="text-cyan">&quot;5 years&quot;</span>,{'\n'} stack: [
            {stack.map((item) => (
              <span key={item}>
                {'\n    '}
                <span className="text-cyan">&quot;{item}&quot;</span>,
              </span>
            ))}
            {'\n'} ],
            {'\n'} building: [
            {building.map((item) => (
              <span key={item}>
                {'\n    '}
                <span className="text-cyan">&quot;{item}&quot;</span>,
              </span>
            ))}
            {'\n'} ],
            {'\n'}
            {'};'}
          </code>
        </pre>
      </Reveal>
    </section>
  );
}
