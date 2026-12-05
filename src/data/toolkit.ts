export type Devicon =
  | 'react-original'
  | 'nextjs-plain'
  | 'vuejs-plain'
  | 'redux-original'
  | 'typescript-plain'
  | 'javascript-plain'
  | 'tailwindcss-plain'
  | 'sass-original'
  | 'nodejs-plain'
  | 'nestjs-original'
  | 'express-original'
  | 'python-plain'
  | 'mongodb-plain'
  | 'postgresql-plain'
  | 'mysql-original'
  | 'amazonwebservices-plain'
  | 'supabase-plain'
  | 'vercel-original'
  | 'docker-plain'
  | 'terraform-plain'
  | 'git-plain'
  | 'vitest-plain'
  | 'salesforce-plain';

export type CustomToolIcon =
  'mcp' | 'rest' | 'cicd' | 'agile' | 'bedrock' | 'cursor' | 'claude' | 'chatgpt' | 'gemini';

export type Tool = {
  name: string;
  icon?: Devicon;
  customIcon?: CustomToolIcon;
};

export type ToolkitGroup = {
  title: string;
  icon: 'frontend' | 'backend' | 'data' | 'cloud' | 'ai' | 'workflow' | 'crm';
  tools: Tool[];
};

export const toolkit: ToolkitGroup[] = [
  {
    title: 'Frontend',
    icon: 'frontend',
    tools: [
      { name: 'React', icon: 'react-original' },
      { name: 'Next.js', icon: 'nextjs-plain' },
      { name: 'Vue', icon: 'vuejs-plain' },
      { name: 'Redux', icon: 'redux-original' },
      { name: 'TanStack', customIcon: 'rest' },
      { name: 'TypeScript', icon: 'typescript-plain' },
      { name: 'JavaScript', icon: 'javascript-plain' },
      { name: 'Tailwind CSS', icon: 'tailwindcss-plain' },
      { name: 'SASS', icon: 'sass-original' },
    ],
  },
  {
    title: 'Backend',
    icon: 'backend',
    tools: [
      { name: 'Node.js', icon: 'nodejs-plain' },
      { name: 'NestJS', icon: 'nestjs-original' },
      { name: 'Express', icon: 'express-original' },
      { name: 'Python', icon: 'python-plain' },
      { name: 'REST', customIcon: 'rest' },
    ],
  },
  {
    title: 'Data',
    icon: 'data',
    tools: [
      { name: 'MongoDB', icon: 'mongodb-plain' },
      { name: 'PostgreSQL', icon: 'postgresql-plain' },
      { name: 'MySQL', icon: 'mysql-original' },
      { name: 'Mongoose', icon: 'mongodb-plain' },
    ],
  },
  {
    title: 'Cloud & DevOps',
    icon: 'cloud',
    tools: [
      { name: 'AWS', icon: 'amazonwebservices-plain' },
      { name: 'Supabase', icon: 'supabase-plain' },
      { name: 'Vercel', icon: 'vercel-original' },
      { name: 'Docker', icon: 'docker-plain' },
      { name: 'CI/CD', customIcon: 'cicd' },
      { name: 'Terraform', icon: 'terraform-plain' },
    ],
  },
  {
    title: 'AI & Agents',
    icon: 'ai',
    tools: [
      { name: 'MCP Servers', customIcon: 'mcp' },
      { name: 'Amazon Bedrock', customIcon: 'bedrock' },
      { name: 'Cursor', customIcon: 'cursor' },
      { name: 'Claude', customIcon: 'claude' },
      { name: 'ChatGPT', customIcon: 'chatgpt' },
      { name: 'Gemini', customIcon: 'gemini' },
    ],
  },
  {
    title: 'Workflow',
    icon: 'workflow',
    tools: [
      { name: 'Git', icon: 'git-plain' },
      { name: 'Vitest', icon: 'vitest-plain' },
      { name: 'Agile', customIcon: 'agile' },
    ],
  },
  {
    title: 'CRM',
    icon: 'crm',
    tools: [{ name: 'Salesforce', icon: 'salesforce-plain' }],
  },
];
