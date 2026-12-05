import { servicesOffered } from '../../data/servicesOffered';
import Icon from '../ui/Icon';
import Reveal from '../ui/Reveal';
import type { JSX } from 'react';
const email = 'tweiss747@gmail.com';
export default function Contact(): JSX.Element {
  return (
    <section id="contact" className="scroll-mt-[72px] pb-24 pt-6" aria-labelledby="contact-title">
      <Reveal>
        <div className="surface-card flex flex-col items-center gap-[18px] border-violet/30 bg-[linear-gradient(135deg,rgba(79,172,254,0.12),rgba(142,68,173,0.18))] px-6 py-12 text-center md:px-10 md:py-14">
          <div className="font-mono text-sm text-cyan">06 / contact</div>
          <h2
            id="contact-title"
            className="font-display text-[clamp(2rem,6vw,3rem)] font-medium text-white"
          >
            Let&apos;s build something
          </h2>
          <p className="max-w-[560px] text-[17px] leading-[1.6]">
            {servicesOffered.closing} Have a project in mind? Reach out.
          </p>
          <div className="mt-1.5 flex flex-wrap justify-center gap-3">
            <a
              href={`mailto:${email}`}
              target="_blank"
              rel="noreferrer"
              className="button-primary"
            >
              <Icon name="mail" className="h-[18px] w-[18px]" />
              Get in touch
            </a>
            <a
              href="https://www.linkedin.com/in/teeweiss/"
              target="_blank"
              rel="noreferrer"
              className="button-secondary"
            >
              Connect on LinkedIn
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
