import '../../../scss/LinkCard.scss';
import type { JSX } from 'react';
interface IProps {
  link: string;
  name: string;
  img: string;
}

export default function LinkCard({ link, name, img }: IProps): JSX.Element {
  return (
    <div className="link-card">
      <a href={link} target="_blank_">
        <div>
          <img src={img} alt={name} />
        </div>
      </a>
    </div>
  );
}
