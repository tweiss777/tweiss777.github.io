import '../../../scss/grid.scss';
import '../../../scss/Name.scss';
import type { JSX } from 'react';
interface IProps {
  name: string;
  title: string;
  about: string;
}

export default function Info({ name, title, about }: IProps): JSX.Element {
  return (
    <div className="name-container column justify-center">
      <h1>
        {'<'}
        {name}
        {'/>'}
      </h1>
      <h2>
        {'<'}
        {title}
        {'/>'}
      </h2>
      <p>{about}</p>
    </div>
  );
}
