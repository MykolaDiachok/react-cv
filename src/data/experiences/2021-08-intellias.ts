import type { Experience } from '../../models/experience.ts';
import type { AiProject } from '../../models/project.ts';

export const aiProjects: AiProject[] = [
  {
    id: 'ai-dev-integration',
    maturity: 'In development',
    name: 'AI-Assisted Development Integration',
    description:
      'I designed and implemented GitHub Copilot workflows to automate repetitive documentation and troubleshooting tasks. For AI-assisted code review, I combined repository-level instructions, scoped rules and reusable prompts.',
    skills: [
      'GitHub Copilot',
      'AI-assisted software engineering',
      'Context engineering',
      'Prompt engineering',
      'Workflow automation',
      'Documentation',
    ],
  },
  {
    id: 'ai-mcp',
    name: 'MCP Server Development',
    description:
      'Engineering tools need project-specific context. I integrated Model Context Protocol (MCP) into development workflows and am developing custom MCP servers. I am exploring how MCP clients can connect tools to enterprise systems.',
    maturity: 'In development',
    skills: ['Model Context Protocol (MCP)', 'MCP server development', 'MCP tool integration'],
  },
  {
    id: 'ai-contract-data-extraction',
    maturity: 'In development',
    name: 'AI Contract Data Extraction & Auto-Fill',
    description:
      'To reduce manual entry, I am developing AI-powered structured data extraction for contract parties, dates, amounts and clauses. The workflow is intended to fill in forms and validate fields for human review.',
    skills: [
      'AI integration',
      'Document processing',
      'Structured data extraction',
      'Workflow automation',
    ],
  },
];

export const Intellias: Experience = {
  id: 'intellias',
  jobTitle: 'Full Stack Developer',
  companyName: 'Intellias',
  companyNameLocal: 'Intellias',
  companyDescription:
    'Intellias is a leading provider of IT solutions for business, government, education, and healthcare sectors across the United States, the United Kingdom, and Canada.',
  location: 'Zagreb, Croatia',
  startDate: new Date('2021-08-01'),
  link: 'https://www.intellias.com/',
  shotDescription: `
  I led the migration of Win32 applications to a multi-tenant web platform using .NET Core, Angular and React for clients in the US, UK and Canada. I built REST APIs, optimized database queries, maintained Azure DevOps pipelines and mentored junior engineers.
  `,
  keyFeatures: [
    '**Led the migration** of legacy Win32 applications to modern web-based multi-tenant systems using .NET Core, Angular, React, significantly improving system performance and user experience.',
    '**Developed and maintained** high-load enterprise applications for a leading multi-brand\n  provider of IT solutions for business, government, education, and healthcare sectors\n  across the United States, the United Kingdom, and Canada.',
    '**Designed and implemented** RESTful APIs to support system integration and new business\n  functionality.',
    '**Analyzed software requirements** and system configurations, producing detailed technical\n  specifications and ensuring alignment with business needs.',
    '**Optimized T-SQL queries and stored procedures** in SQL Server and worked on performance in MongoDB, IBM i and Elasticsearch.',
    '**Configured and maintained CI/CD pipelines** using Azure DevOps, enabling faster releases\n  and minimizing deployment risks.',
    '**Collaborated closely with distributed Agile teams** across Europe, North America, and Asia,\n  ensuring timely delivery and high product quality.',
    '**Contributed to solution architecture** and guided technical decisions across projects.',
  ],
  skills: ['.NET', 'C#', '.NET Core', 'API', 'Angular', 'Azure DevOps', 'CI/CD'],
  projects: [
    ...aiProjects,
    {
      id: 'devexpress-grid-optimization',
      name: 'DevExpress Data Grid Optimization',
      description:
        'Developed UI features with DevExpress(DevExtreme) components and improved performance end-to-end (UI + API) for large grids/tables and datasets. Optimized API queries and data sources to enable fast, reliable server-side sorting, pagination, and filtering, reduced payload size, and improved rendering and interaction responsiveness for end users.',
      role: 'Full Stack Developer',
      skills: ['DevExpress', 'performance optimization', 'data sources', 'UI'],
    },
    {
      id: 'support-old-apps',
      name: 'Support for Legacy Win32 Applications',
      description:
        'Maintained and enhanced legacy Win32 applications while planning and executing their migration to modern web-based solutions using .NET Core, Angular, and React. Ensured seamless integration with existing systems and improved user experience.',
      role: 'Full Stack Developer',
    },
    {
      id: 'contract-editor',
      name: 'Contract Editor',
      description:
        'Developed a web-based contract editor for a leading multi-brand provider of IT solutions for business, government, education, and healthcare sectors across the United States, the United Kingdom, and Canada.',
      role: 'Full Stack Developer',
    },
    {
      id: 'quick-reg',
      name: 'Quick Registration System',
      description:
        'Migrated a legacy Win32 quick registration system to a modern web application using .NET Core and Angular, enhancing user experience and system performance.',
      role: 'Full Stack Developer',
      skills: ['.NET', '.NET Core', 'API', 'Angular'],
    },
    {
      id: 'bid-admin',
      name: 'Bid Administration System',
      description:
        'Developed a web-based bid administration system for a leading multi-brand provider of IT solutions for business, government, education, and healthcare sectors across the United States, the United Kingdom, and Canada.',
      role: 'Full Stack Developer',
    },
  ],
};
