import { socialLinks } from '../../data/socialLinks';
import Icon from './Icon';

export default function SocialLinks() {
  return (
    <div className="flex flex-wrap gap-3">
      {socialLinks.map((link) => (
        <a
          key={link.name}
          href={link.href}
          target="_blank"
          rel="noreferrer"
          className="icon-button"
          aria-label={link.name}
        >
          <Icon name={link.icon} className="h-5 w-5" />
        </a>
      ))}
    </div>
  );
}
