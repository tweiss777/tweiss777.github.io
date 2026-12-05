import Icon, { type IconName } from '../ui/Icon';
import type { Tool } from '../../data/toolkit';
import { toolIcons } from './devicons';
import type { JSX } from 'react';

const customIcons: Record<NonNullable<Tool['customIcon']>, IconName> = {
  mcp: 'plug',
  rest: 'arrow-right-left',
  cicd: 'refresh',
  agile: 'refresh',
  bedrock: 'cpu',
  cursor: 'cursor',
  claude: 'sparkles',
  chatgpt: 'message',
  gemini: 'sparkles',
};

type ToolIconProps = {
  tool: Tool;
};

export default function ToolIcon({ tool }: ToolIconProps): JSX.Element | null {
  if (tool.icon) {
    return (
      <img src={toolIcons[tool.icon]} alt="" className="h-4 w-4 object-contain" loading="lazy" />
    );
  }

  if (tool.customIcon) {
    return <Icon name={customIcons[tool.customIcon]} className="h-4 w-4 text-cyan" />;
  }

  return null;
}
