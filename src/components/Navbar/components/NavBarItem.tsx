import { Link } from 'react-router-dom';
import type { JSX } from 'react';
interface IProps {
  name: string;
  path: string;
  selected: boolean;
}
export default function NavBarItem({ selected, path, name }: IProps): JSX.Element {
  return (
    <li className={selected ? 'selected' : ''}>
      <Link key={path} to={path} className="nav-link">
        {name}
      </Link>
    </li>
  );
}
