import type { Experience } from '../../models/experience.ts';

export const veresenPlus: Experience = {
  id: 'veresen-plus',
  jobTitle: 'Software Engineer to Chief Information Officer (CIO)',
  companyName: 'Veresen Plus',
  companyNameLocal: 'Вересень Плюс, Файно маркет',
  companyDescription:
    'Regional grocery retail company operating under the Faino Market brand, which evolved from a small wholesale business into a large regional retail network.',
  link: 'https://fainomarket.ua/',
  location: 'Kropyvnytskyi, Ukraine',
  startDate: new Date('2002-11-01'),
  endDate: new Date('2008-06-01'),

  shotDescription: `
    Joined the company during its early stages and contributed
    to its transformation from a small wholesale business into
    a large regional grocery retail network. Progressed from
    Software Engineer to Chief Information Officer (CIO),
    combining hands-on software engineering, ERP development,
    mobile application development, enterprise system
    integration, and IT leadership.
  `.trim(),

  keyFeatures: [
    '**Progressed from Software Engineer to CIO**, taking responsibility for enterprise software development and IT strategy.',

    '**Designed and developed enterprise accounting systems** supporting financial accounting, management accounting, wholesale, and retail operations.',

    '**Designed and implemented ERP solutions** based on 1C:Enterprise, adapting business functionality to the company’s expanding operational requirements.',

    '**Developed mobile enterprise applications** using C# for Pocket PC and Windows Mobile, and Java for Nokia mobile phones.',

    '**Implemented structured XML-based data exchange** between mobile applications and centralized enterprise information systems.',

    '**Integrated heterogeneous enterprise systems**, connecting mobile applications, accounting systems, and business management software.',

    '**Developed database-driven business solutions** using Microsoft SQL Server.',

    '**Contributed to enterprise system scalability**, supporting the transformation from wholesale operations into a regional grocery retail network.',

    '**Combined hands-on software engineering with IT leadership**, aligning technology development with evolving business requirements.',
  ],

  skills: [
    'C#',
    'Java',
    'Microsoft SQL Server',
    '1C:Enterprise',
    'XML',
    'Pocket PC',
    'Windows Mobile',
    'Mobile Application Development',
    'Mobile Data Collection',
    'Data Exchange',
    'Data Integration',
    'ERP Development',
    'ERP Integration',
    'Enterprise Architecture',
    'System Integration',
    'System Scalability',
    'Business Process Automation',
    'Financial Accounting',
    'Management Accounting',
    'Retail Automation',
    'Wholesale Management',
    'IT Leadership',
    'IT Strategy',
    'Business Transformation',
  ],

  projects: [
    {
      id: 'veresen-enterprise-accounting',
      name: 'Enterprise Accounting & ERP System',
      description:
        'Designed and developed enterprise financial and management accounting solutions based on 1C:Enterprise. Adapted accounting and business management functionality to support the company’s transition from wholesale operations to a growing regional grocery retail network.',
      role: 'Software Engineer / CIO',
      skills: [
        '1C:Enterprise',
        'ERP Development',
        'Financial Accounting',
        'Management Accounting',
        'Business Process Automation',
        'Retail Automation',
        'Wholesale Management',
      ],
    },
    {
      id: 'veresen-mobile-business',
      name: 'Mobile Enterprise Applications & Data Exchange',
      description:
        'Designed and developed mobile business applications using C# for Pocket PC and Windows Mobile, as well as Java for Nokia mobile phones. Implemented XML-based data exchange between mobile devices and centralized enterprise systems, supporting mobile business operations before widespread mobile internet and smartphone adoption.',
      role: 'Software Engineer',
      skills: [
        'C#',
        'Java',
        'XML',
        'Pocket PC',
        'Windows Mobile',
        'Mobile Application Development',
        'Mobile Data Collection',
        'Data Exchange',
        'System Integration',
      ],
    },
    {
      id: 'veresen-enterprise-integration',
      name: 'Enterprise System Integration',
      description:
        'Integrated accounting, business management, and mobile applications to establish interconnected business processes across the growing retail organization. Developed database-driven solutions and structured data exchange between heterogeneous enterprise systems.',
      role: 'Software Engineer / CIO',
      skills: [
        'System Integration',
        'Microsoft SQL Server',
        '1C:Enterprise',
        'XML',
        'ERP Integration',
        'Enterprise Architecture',
        'Data Integration',
        'Data Exchange',
      ],
    },
    {
      id: 'veresen-digital-transformation',
      name: 'Wholesale to Retail Business Transformation',
      description:
        'Contributed to the technological transformation of the company from a small wholesale business into a regional grocery retail network. Combined hands-on software engineering, enterprise system integration, and IT leadership to support organizational growth, system scalability, and evolving operational requirements.',
      role: 'Chief Information Officer (CIO)',
      skills: [
        'IT Leadership',
        'IT Strategy',
        'Business Transformation',
        'Enterprise Architecture',
        'Retail Automation',
        'Business Process Automation',
        'System Scalability',
      ],
    },
  ],
};
