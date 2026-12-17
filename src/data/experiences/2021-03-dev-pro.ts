import type { Experience } from '../../models/experience.ts';

export const DevPro: Experience = {
  id: 'devpro',
  jobTitle: 'Senior C# Developer',
  companyName: 'DevPro',
  companyNameLocal: 'DevPro',
  companyDescription:
    'DevPro is a leading provider of IT solutions for business, government, education, and healthcare sectors across the United States, the United Kingdom, and Canada.',
  location: 'Kyiv, Ukraine',
  startDate: new Date('2021-03-01'),
  endDate: new Date('2021-08-01'),
  link: 'https://dev.pro/',
  shotDescription: `
  I analyzed the existing architecture of a restaurant management system used in the US and Canada, designed the target architecture and guided teams through legacy maintenance and modernization.
  `,
  keyFeatures: [
    'Analyzed current state architecture and designed future state architecture also analyzed current projects portfolio and provided recommended actions for the in-flight and future planned projects as part of the transformation program planning.',
    'Worked with a talented team that adheres to an agile development methodology and ensures the proper use of test-driven development for producing high-quality output',
    'Designed high-quality architectures that meet customer requirements and are consistent with enterprise architectural standards',
    'Supported and developed a large highly loaded enterprise project',
    'Maintained Legacy Systems',
    'Refactored Legacy Code Base',
    'Performed Code Review and refactoring and addressing performance and security issues.',
    'Implemented documents for solution architectures',
  ],
  skills: ['.NET', 'C#', '.NET Core', 'API', 'Angular', 'Azure DevOps', 'CI/CD', 'VB', 'SQL'],
  projects: [
    {
      id: 'support-visual-basic',
      name: 'Legacy Enterprise System Support (VB / .NET)',
      description: `Long-running, mission-critical enterprise system used by restaurant chains across the US and Canada. The platform consisted of multiple tightly coupled subsystems covering operations, billing, reporting, integrations, and back-office workflows, with high availability and performance requirements.`,
      role: 'Full Stack Developer',
      skills: ['.NET', 'VB', 'TFS', 'SQL'],
    },
    {
      id: 'migration-to-modern-platform',
      name: 'Legacy-to-Modern Platform Transformation (API / Angular)',
      description: `Strategic transformation program to migrate a monolithic legacy platform to a modern, service-oriented architecture with a web-based frontend, while continuing to support existing customers and live operations.`,
      role: 'Full Stack Developer',
      skills: ['.NET', 'C#', '.NET Core', 'API', 'Angular', 'Azure DevOps', 'CI/CD'],
    },
  ],
};
