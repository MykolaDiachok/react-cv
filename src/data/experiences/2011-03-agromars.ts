import type { Experience } from '../../models/experience.ts';

export const Agromars: Experience = {
  id: 'agromars',
  jobTitle: 'Chief Information Officer (CIO)',
  companyName: 'Agromars',
  companyNameLocal: 'Агромарс',
  companyDescription:
    'Large vertically integrated poultry production and food manufacturing company operating multiple production facilities and subsidiaries in Ukraine.',
  location: 'Kyiv, Ukraine',
  startDate: new Date('2011-03-01'),
  endDate: new Date('2011-10-01'),
  link: 'https://agromars.com/',

  shotDescription: `
    Joined Agromars as Chief Information Officer (CIO) during
    a challenging period of IT restructuring and enterprise
    system stabilization. Built a multidisciplinary IT team,
    addressed technical issues inherited from external
    implementation partners, and optimized business-critical
    ERP systems supporting continuous manufacturing operations.
    Combined IT leadership with hands-on engineering,
    enterprise system integration, and infrastructure development.
  `.trim(),

  keyFeatures: [
    '**Built and managed a multidisciplinary IT department of 15 professionals**, establishing internal technical capabilities and recruiting engineering specialists.',

    '**Stabilized business-critical enterprise systems**, addressing technical and functional issues inherited from external implementation partners.',

    '**Maintained and customized manufacturing ERP systems** based on 1C:Enterprise 8.1 Manufacturing Enterprise Management.',

    '**Led the ERP platform migration to 1C:Enterprise 8.2**, supporting continuity of business-critical manufacturing operations.',

    '**Optimized enterprise application and database performance** to support high-load, 24/7 manufacturing operations.',

    '**Integrated ERP and corporate financial management systems**, including Intalev Corporate Finance.',

    '**Developed automated data exchange solutions between subsidiaries** using direct SQL queries and database-level integration.',

    '**Led the commissioning of a corporate data center** based on HP BladeSystem server infrastructure.',

    '**Provided IT support for the launch of a new poultry slaughtering facility**, supporting the integration of production operations with enterprise systems.',

    '**Designed corporate network infrastructure solutions** for connecting geographically distributed remote offices.',

    '**Designed manufacturing automation solutions** for poultry reception, quantity accounting, and finished product processing.',

    '**Established internal IT support and development capabilities**, including personnel recruitment, selection, and onboarding.',
  ],

  skills: [
    '1C:Enterprise 8.1',
    '1C:Enterprise 8.2',
    'Intalev Corporate Finance',
    'Microsoft SQL Server',
    'SQL',
    'HP BladeSystem',
    'ERP Development',
    'ERP Modernization',
    'ERP Migration',
    'ERP Integration',
    'Enterprise Architecture',
    'Enterprise System Stabilization',
    'System Integration',
    'Data Integration',
    'Data Exchange',
    'Database Performance Optimization',
    'Application Performance Optimization',
    'High Availability',
    'Business Process Automation',
    'Manufacturing Automation',
    'Production Accounting',
    'Financial Accounting',
    'Management Accounting',
    'Data Center Infrastructure',
    'Corporate Networking',
    'IT Infrastructure Management',
    'IT Department Restructuring',
    'IT Leadership',
    'IT Strategy',
    'Technical Recruitment',
    'Team Building',
    'Technical Debt Remediation',
  ],

  projects: [
    {
      id: 'agromars-erp-stabilization',
      name: 'Enterprise ERP Stabilization & Modernization',
      description:
        'Stabilized business-critical manufacturing ERP systems based on 1C:Enterprise. Investigated and resolved technical and functional issues inherited from external implementation partners, customized existing configurations, and optimized system performance for continuous high-load manufacturing operations. Led the migration from 1C:Enterprise 8.1 to 8.2.',
      role: 'CIO / Software Engineer',
      skills: [
        '1C:Enterprise 8.1',
        '1C:Enterprise 8.2',
        'ERP Modernization',
        'ERP Migration',
        'Performance Optimization',
        'Technical Debt Remediation',
        'Enterprise System Stabilization',
      ],
    },
    {
      id: 'agromars-financial-integration',
      name: 'ERP & Corporate Financial Management Integration',
      description:
        'Integrated manufacturing ERP systems with Intalev Corporate Finance. Customized system configurations and implemented automated data exchange between operational accounting and corporate financial management systems.',
      role: 'CIO / Software Engineer',
      skills: [
        '1C:Enterprise',
        'Intalev Corporate Finance',
        'ERP Integration',
        'Financial Accounting',
        'Management Accounting',
        'System Integration',
        'Data Exchange',
      ],
    },
    {
      id: 'agromars-distributed-data-integration',
      name: 'Distributed Enterprise Data Integration',
      description:
        'Developed automated data exchange solutions between geographically distributed subsidiaries using direct SQL queries and database-level integration. Supported data exchange and consolidation across enterprise business systems.',
      role: 'CIO / Software Engineer',
      skills: [
        'Microsoft SQL Server',
        'SQL',
        'Data Integration',
        'Data Exchange',
        'Distributed Business Systems',
        'Database Performance Optimization',
        'System Integration',
      ],
    },
    {
      id: 'agromars-datacenter',
      name: 'Corporate Data Center & Network Infrastructure',
      description:
        'Led the commissioning of a corporate data center based on HP BladeSystem infrastructure. Maintained existing enterprise infrastructure and designed network connectivity solutions for geographically distributed remote offices.',
      role: 'Chief Information Officer (CIO)',
      skills: [
        'HP BladeSystem',
        'Data Center Infrastructure',
        'Corporate Networking',
        'IT Infrastructure Management',
        'Enterprise Architecture',
        'IT Leadership',
      ],
    },
    {
      id: 'agromars-manufacturing-automation',
      name: 'Poultry Manufacturing Process Automation',
      description:
        'Provided IT support for the launch of a new poultry slaughtering facility. Designed automation solutions for poultry reception, quantity accounting, finished product processing, and integration with manufacturing accounting systems.',
      role: 'CIO / Solution Architect',
      skills: [
        'Manufacturing Automation',
        'Production Accounting',
        'Business Process Analysis',
        'ERP Integration',
        'Solution Architecture',
        'Business Process Automation',
      ],
    },
    {
      id: 'agromars-it-restructuring',
      name: 'IT Department Restructuring & Team Development',
      description:
        'Built internal IT capabilities during a challenging organizational restructuring period. Recruited, selected, onboarded, and managed a multidisciplinary team of 15 IT professionals responsible for software development, enterprise systems, infrastructure, and technical support.',
      role: 'Chief Information Officer (CIO)',
      skills: [
        'IT Department Restructuring',
        'IT Leadership',
        'Team Building',
        'Team Management',
        'Technical Recruitment',
        'IT Operations',
        'IT Strategy',
      ],
    },
  ],
};
