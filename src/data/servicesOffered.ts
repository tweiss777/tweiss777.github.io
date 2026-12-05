export type Service = {
  title: string;
  description: string;
  bullets?: string[];
};

export type ServicesSection = {
  title: string;
  services: Service[];
  closing: string;
};

export const servicesOffered: ServicesSection = {
  title: 'How I can help',
  services: [
    {
      title: 'Front-End Development',
      description:
        'Modern, responsive interfaces in React and TypeScript — performance-focused and consistent across devices.',
      bullets: [
        'Performance focused',
        'Clean and responsive design',
        'Intuitive user experiences that scale across devices.',
      ],
    },
    {
      title: 'Back-End & APIs',
      description:
        'Robust APIs and business logic built for reliability, scalability and long-term maintainability.',
      bullets: ['Reliability', 'Scalability', 'Long-term maintainability.'],
    },
    {
      title: 'Full-Stack Apps',
      description:
        'Concept to deployment, with clean architecture and production-ready performance.',
      bullets: [
        'End-to-end development from concept to deployment',
        'Clean architecture and seamless frontend/backend integration',
        'Production-ready performance',
      ],
    },
    {
      title: 'Cloud & DevOps',
      description:
        'Containerized deploys on AWS ECS, load balancers, VPC networking and Docker environments.',
      bullets: [
        'Deploying containerized applications using AWS ECS',
        'Configuring Application Load Balancers (ALB)',
        'Working within VPCs (networking, security, infrastructure)',
        'Managing Docker-based environments',
      ],
    },
    {
      title: 'Integrations & Automation',
      description:
        'Connecting third-party services and automating workflows to cut manual overhead.',
      bullets: [
        'Building integrations between third-party services',
        'Automating workflows to improve efficiency and reduce manual overhead',
      ],
    },
    {
      title: 'Internal Tools & Dashboards',
      description: 'Admin panels and dashboards that support day-to-day operations and decisions.',
      bullets: [
        'Custom admin panels and dashboards',
        'Internal tools for business operations and decision-making',
      ],
    },
  ],
  closing: 'I focus on clean, scalable solutions built to run reliably in real-world production.',
};
