import '../../../scss/Services.scss';
import type { JSX } from 'react';

interface IProps {
  title: string;
  closing: string;
  children: React.ReactNode;
}

export default function ServicesGroup({ title, closing, children }: IProps): JSX.Element {
  return (
    <section className="services-section">
      <h2 className="services-title">{title}</h2>
      <div className="services-grid">{children}</div>
      <p className="services-closing">{closing}</p>
    </section>
  );
}
