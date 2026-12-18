import type { Experience } from '../../models/experience.ts';

export const mangust: Experience = {
  id: 'mangust',
  jobTitle: 'Software Engineer',
  companyName: 'Mangust',
  companyNameLocal: 'Мангуст',
  companyDescription:
    'Provider of accounting software and business process automation solutions for companies across multiple industries.',
  location: 'Kropyvnytskyi, Ukraine',
  startDate: new Date('2000-10-01'),
  endDate: new Date('2002-02-01'),

  shotDescription: `
    Developed and implemented customized business automation
    solutions for client companies across multiple industries.
    Combined hands-on software development with business
    requirements analysis, accounting system integration,
    customer-facing implementation, and reporting automation.
  `.trim(),

  keyFeatures: [
    '**Analyzed customer business requirements** and developed customized software solutions for companies across multiple industries.',

    '**Developed and implemented financial and management accounting systems**, adapting functionality to customer-specific business processes.',

    '**Developed sales management and business automation solutions**, supporting commercial and operational activities.',

    '**Automated payroll processing and salary calculations**, supporting employee compensation and accounting workflows.',

    '**Developed production costing and cost calculation functionality** for manufacturing businesses.',

    '**Integrated business and accounting subsystems**, enabling data exchange between operational and financial applications.',

    '**Automated financial, management, and statutory tax reporting**, supporting business analysis and regulatory requirements.',

    '**Worked directly with customers** on software implementation, system configuration, and adaptation to business requirements.',
  ],

  skills: [
    'Software Development',
    'Business Process Automation',
    'Business Analysis',
    'Requirements Analysis',
    'Software Implementation',
    'Software Customization',
    'Financial Accounting',
    'Management Accounting',
    'Sales Management',
    'Payroll Processing',
    'Production Costing',
    'Cost Accounting',
    'Manufacturing Automation',
    'System Integration',
    'Data Integration',
    'Data Exchange',
    'Financial Reporting',
    'Management Reporting',
    'Tax Reporting',
    'Reporting Automation',
    'Customer-facing Software Engineering',
  ],

  projects: [
    {
      id: 'mangust-accounting-systems',
      name: 'Financial & Management Accounting Systems',
      description:
        'Developed and customized financial and management accounting solutions for client companies across multiple industries. Adapted accounting functionality and business workflows to individual customer requirements.',
      role: 'Software Engineer',
      skills: [
        'Financial Accounting',
        'Management Accounting',
        'Business Process Automation',
        'Requirements Analysis',
        'Software Customization',
      ],
    },
    {
      id: 'mangust-sales-automation',
      name: 'Sales & Business Process Automation',
      description:
        'Developed software solutions supporting sales management and operational business processes. Customized application functionality according to the requirements of individual businesses.',
      role: 'Software Engineer',
      skills: [
        'Sales Management',
        'Business Process Automation',
        'Business Analysis',
        'Software Development',
        'Software Implementation',
      ],
    },
    {
      id: 'mangust-production-costing',
      name: 'Manufacturing & Production Costing',
      description:
        'Developed production cost calculation and cost accounting functionality for manufacturing companies, supporting production-related financial and management accounting processes.',
      role: 'Software Engineer',
      skills: [
        'Production Costing',
        'Cost Accounting',
        'Manufacturing Automation',
        'Management Accounting',
        'Business Process Automation',
      ],
    },
    {
      id: 'mangust-payroll-automation',
      name: 'Payroll & Salary Accounting Automation',
      description:
        'Developed and implemented payroll calculation and salary accounting functionality, automating employee compensation and related accounting processes.',
      role: 'Software Engineer',
      skills: [
        'Payroll Processing',
        'Financial Accounting',
        'Business Process Automation',
        'Software Development',
      ],
    },
    {
      id: 'mangust-system-integration',
      name: 'Business System Integration & Data Exchange',
      description:
        'Integrated accounting, sales, payroll, and manufacturing subsystems, enabling structured data exchange between business applications and supporting interconnected business processes.',
      role: 'Software Engineer',
      skills: [
        'System Integration',
        'Data Integration',
        'Data Exchange',
        'Business Process Automation',
        'Financial Accounting',
      ],
    },
    {
      id: 'mangust-reporting-automation',
      name: 'Financial & Statutory Reporting Automation',
      description:
        'Developed automated financial, management, and statutory tax reporting solutions, supporting business reporting and regulatory requirements across client organizations.',
      role: 'Software Engineer',
      skills: [
        'Financial Reporting',
        'Management Reporting',
        'Tax Reporting',
        'Reporting Automation',
        'Financial Accounting',
      ],
    },
  ],
};
