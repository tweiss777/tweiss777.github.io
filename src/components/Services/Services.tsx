import { servicesOffered } from '../../data/servicesOffered';
import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';
import ServiceCard from './Components/ServiceCard';
import type { JSX } from 'react';

export default function Services(): JSX.Element {
  return (
    <section id="services" className="section-shell" aria-labelledby="services-title">
      <Reveal>
        <SectionHeading
          sectionNum="02 / services"
          title={servicesOffered.title}
          titleId="services-title"
        />
      </Reveal>
      <Reveal className="surface-card mt-8 grid grid-cols-1 gap-px overflow-hidden bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-3">
        {servicesOffered.services.map((service, index) => (
          <ServiceCard
            key={service.title}
            index={index + 1}
            title={service.title}
            description={service.description}
            bullets={service.bullets}
          />
        ))}
      </Reveal>
      <Reveal>
        <p className="mx-auto mt-7 max-w-2xl text-center text-[15px] leading-6 text-mist/70">
          {servicesOffered.closing}
        </p>
      </Reveal>
    </section>
  );
}
