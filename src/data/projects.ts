export type Project = {
  title: string;
  description: string;
  tags: string[];
  link?: string;
  repo?: string;
};

export const projects: Project[] = [
  {
    title: 'Sleeper MCP Server',
    description:
      'MCP server over the Sleeper fantasy API, exposing league, roster and matchup data to LLM clients.',
    tags: ['MCP', 'Python'],
    repo: 'https://github.com/tweiss777/sleeper-mcp',
  },
  {
    title: 'Salesforce MCP Server',
    description:
      'Python MCP server for CRUD on leads, opportunities, contacts and accounts — custom fields included.',
    tags: ['MCP', 'Python'],
    repo: 'https://github.com/tweiss777/salesforce-mcp',
  },
  {
    title: 'AutoTireRescue.com',
    description: 'Website for roadside assistance, tire repair and lockout services.',
    tags: ['React', 'Client work'],
    repo: 'https://github.com/tweiss777/TireRescue.com/',
    link: 'https://autotirerescue.com/',
  },
  {
    title: 'SmartJobs',
    description:
      'Matches job descriptions against a résumé and recommends the skills to add or improve.',
    tags: ['.NET', 'Python'],
    repo: 'https://github.com/tweiss777/CapstoneAPI/tree/master',
  },
  {
    title: 'Admin Dashboard',
    description:
      'Auth, role-based access, CRUD and filtering with a React frontend and Fastify backend.',
    tags: ['React', 'Fastify'],
    repo: 'https://github.com/tweiss777/ReactAdminDashboard',
  },
  {
    title: 'TypeOff',
    description: 'iOS type-racing game that measures typing speed and accuracy.',
    tags: ['iOS', 'Swift'],
    repo: 'https://bitbucket.org/tweiss777/typeoff/src/master/',
  },
  {
    title: 'Web Calculator',
    description: 'An iOS-styled calculator in plain HTML, CSS and JavaScript.',
    tags: ['JavaScript'],
    repo: 'https://github.com/tweiss777/basic-calculator',
    link: 'https://calculator.tal-weiss.com/',
  },
];
