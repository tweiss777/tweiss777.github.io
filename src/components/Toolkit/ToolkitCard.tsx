import type { ToolkitGroup } from '../../data/toolkit';
import Icon, { type IconName } from '../ui/Icon';
import ToolIcon from './ToolIcon';
import type { JSX } from 'react';

const groupIcons: Record<ToolkitGroup['icon'], IconName> = {
  frontend: 'monitor',
  backend: 'server',
  data: 'database',
  cloud: 'cloud',
  ai: 'bot',
  workflow: 'workflow',
  crm: 'users',
};

type ToolkitCardProps = {
  group: ToolkitGroup;
};

export default function ToolkitCard({ group }: ToolkitCardProps): JSX.Element {
  return (
    <article className="surface-card flex flex-col gap-4 p-6">
      <h3 className="flex items-center gap-3 font-display text-xl font-medium text-white">
        <Icon
          name={groupIcons[group.icon]}
          className={`h-[22px] w-[22px] ${group.icon === 'ai' ? 'text-violet' : 'text-blue'}`}
        />
        {group.title}
      </h3>
      <ul className="flex flex-wrap gap-2" role="list">
        {group.tools.map((tool) => (
          <li key={tool.name} className="chip">
            <ToolIcon tool={tool} />
            {tool.name}
          </li>
        ))}
      </ul>
    </article>
  );
}
