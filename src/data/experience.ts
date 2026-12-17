export type ExperienceItem = {
  company: string;
  position: string;
  date: string;
  logo?: string;
  highlights: string[];
  details?: {
    heading: string;
    items: string[];
  }[];
};

export const experience: ExperienceItem[] = [
  {
    company: 'Big Think Capital',
    position: 'Full Stack Engineer',
    date: 'Aug 2024 — Oct 2026',
    logo: 'https://tals-assets.s3.us-east-1.amazonaws.com/portfolio-assets/BigThinkCapital.png',
    highlights: [
      'Architected a multi-AZ AWS VPC across three Availability Zones, with a NAT Gateway per AZ, running ECS Fargate services for a B2B financial platform and an in-house e-sign platform. The PostgreSQL RDS database stays private, reachable through a jump server over SSH.',
      'Scoped a lead abandonment recovery system with the marketing team, then architected and shipped a multi-channel (SMS/email) automation using AWS Step Functions, Lambda and MongoDB, converting unengaged leads into recovered revenue.',
      'Designed and shipped an AI-powered document classifier using Python and Amazon Bedrock that auto-tags uploaded financial documents and assigns confidence scores, flagging uncertain cases for human review.',
      'Replaced third-party document watermarking with an in-house solution on AWS S3, reducing costs and increasing efficiency.',
      'Migrated the backend of a B2B financial market system from Azure Functions to AWS ECS and built a scalable REST API with Node.js, NestJS and MongoDB with Mongoose, including routes, middleware, guards, validation and database queries.',
      'Built webhook-based API routes in Next.js to sync Salesforce data in real time for a partner portal, eliminating manual data entry and keeping MongoDB records consistent with deduplication logic.',
      'Built custom Apex classes and triggers to handle database events for automated Salesforce business workflows.',
      'Rebuilt the signup page using Cursor and Figma MCP with SSO across Google, Microsoft and Facebook, compressing a three-week estimate into four days and reducing signup completion time by ~40%.',
      'Developed React components, pages and custom hooks with SCSS and TypeScript, plus service functions for a backend hosted on Azure.',
    ],
    details: [
      {
        heading: 'Frontend',
        items: [
          'Developed and maintained React components, pages, and custom hooks using SCSS and TypeScript.',
          'Wrote custom service functions to interact with a backend hosted on Azure.',
          'Leveraged Tailwind CSS to customize and style internal applications and responsive pages, prioritizing mobile-first usability and ensuring consistency across devices.',
          "Deployed and developed Lightning Web Components (LWC) on Salesforce using Salesforce's UI libraries to create custom UIs, dashboards, and quick actions.",
        ],
      },
      {
        heading: 'Backend',
        items: [
          "Migrated the financial market system's backend from Azure Functions to AWS ECS and built a scalable API following the REST architecture using Node.js, NestJS, and MongoDB with Mongoose.",
          'Implemented routes, middleware, guards, validation, and database querying.',
          'Wrote and debugged serverless functions using AWS Lambda for cron jobs, webhooks, and third-party integrations.',
          'Enhanced automated Salesforce workflows by developing custom Apex classes and triggers, enabling seamless database event handling and integrating business logic with Lightning Web Components.',
          'Ensured codebase stability through JEST unit testing and achieved high code coverage.',
        ],
      },
      {
        heading: 'Owned Features & Projects',
        items: [
          'Built an internal email app to fetch pre-built templates with dynamic parameters for personalized merchant responses.',
          'Replaced third-party document watermarking with an in-house solution using AWS S3 for file storage, reducing costs and increasing efficiency.',
          'Migrated authentication and authorization flows to Amazon Cognito by setting up user pools for profile management and developing webhooks to handle post-sign-up and post-login events.',
        ],
      },
    ],
  },
  {
    company: 'The5ers.com',
    position: 'Full Stack Engineer',
    date: 'Jun 2022 — Jan 2024',
    logo: 'https://tals-assets.s3.us-east-1.amazonaws.com/portfolio-assets/5erslogo.svg',
    highlights: [
      'Architected and built the payment flow for trader purchases, handling post-payment processing through AWS Lambda webhooks as part of a 4-engineer team building a fintech platform for capital market dealers.',
      'Migrated a large legacy codebase to Node.js, Express, React, Vue.js, and TypeScript over approximately 12 weeks, improving performance, scalability, and maintainability.',
      'Managed both SQL (MySQL) and NoSQL (MongoDB) databases, adapting to project-specific needs.',
      'Revamped payment processors using AWS Lambda, integrating multiple payment APIs for improved post-payment functionality.',
      'Implemented CI/CD pipelines with AWS, Docker, and Git; utilized Jira for task tracking and S3 for cloud storage.',
      'Contributed to increasing the customer base from 40,000 to 60,000 by revamping key product features.',
    ],
    details: [
      {
        heading: 'Platform & Delivery',
        items: [
          'Collaborated within a team of 4 full-stack developers, contributing to the development of a fintech platform for capital market dealers combining algorithmic systems.',
          'Improved performance and scalability by seamlessly migrating a large legacy codebase to Node.js, Express, React, Vue.js, and TypeScript, enhancing code integrity and facilitating streamlined maintenance of complex systems.',
          'Managed various databases, proficiently navigating between MongoDB and MySQL to tailor solutions to project-specific requirements.',
          'Utilized AWS Lambda; revamped existing payment processors; seamlessly integrated diverse payment APIs, resulting in enhanced post-payment functionality.',
          'Implemented efficient deployment pipelines using AWS CI/CD and Docker; used Jira for task management, S3 for cloud storage, and Git for version control, enhancing the reliability of software releases.',
          'Increased customer base by 50% within 6 months after revamping key features.',
        ],
      },
    ],
  },
  {
    company: 'Israel Air Force',
    position: 'Backend Developer',
    date: 'Feb 2020 — Aug 2021',
    logo: 'https://tals-assets.s3.us-east-1.amazonaws.com/portfolio-assets/israeli_air_force_logo%3Fe%3D176iaf.jpeg',
    highlights: [],
  },
];
