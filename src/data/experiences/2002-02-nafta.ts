import type { Experience } from '../../models/experience.ts';

export const naftaProduct: Experience = {
  id: 'nafta-product',
  jobTitle: 'Software Engineer',
  companyName: 'KirovohradNaftaProduct',
  companyNameLocal: 'КіровоградНафтаПродукт',
  companyDescription:
    'Regional petroleum distribution and retail company operating a network of oil depots and ANP fuel stations in the Kirovohrad region of Ukraine.',
  location: 'Kropyvnytskyi, Ukraine',
  startDate: new Date('2002-02-01'),
  endDate: new Date('2002-11-01'),

  shotDescription: `
    Developed and integrated enterprise accounting and business
    management solutions for a regional network of oil depots
    and fuel stations. Focused on ERP development, enterprise
    system integration, automated data exchange, financial and
    management accounting, and business reporting.
  `.trim(),

  keyFeatures: [
    '**Developed and customized enterprise accounting systems** based on 1C:Enterprise, supporting petroleum distribution and retail operations.',

    '**Integrated operational management software with accounting systems**, ensuring data exchange between business and financial subsystems.',

    '**Implemented automated data exchange mechanisms** across a distributed network of oil depots, fuel stations, and accounting systems.',

    '**Developed financial and management reporting solutions** supporting operational analysis and reporting across business units.',

    '**Automated statutory tax reporting**, supporting accounting and regulatory requirements.',

    '**Developed cost analysis and expense accounting functionality** to support financial management and operational cost analysis.',

    '**Implemented payroll calculation and salary accounting functionality**, supporting employee compensation processes.',

    '**Analyzed business requirements and automated operational workflows** across petroleum distribution and retail operations.',
  ],

  skills: [
    '1C:Enterprise',
    'ERP Development',
    'ERP Integration',
    'Enterprise System Integration',
    'Distributed Business Systems',
    'Data Exchange',
    'Data Integration',
    'Business Process Automation',
    'Financial Accounting',
    'Management Accounting',
    'Cost Analysis',
    'Expense Accounting',
    'Payroll Processing',
    'Business Reporting',
    'Tax Reporting',
    'Requirements Analysis',
    'Retail Automation',
    'Petroleum Distribution',
  ],

  projects: [
    {
      id: 'nafta-enterprise-accounting',
      name: 'Enterprise Accounting & ERP System',
      description:
        'Developed and customized enterprise financial and management accounting solutions based on 1C:Enterprise, supporting the operational requirements of a regional petroleum distribution and fuel retail network.',
      role: 'Software Engineer',
      skills: [
        '1C:Enterprise',
        'ERP Development',
        'Financial Accounting',
        'Management Accounting',
        'Business Process Automation',
      ],
    },
    {
      id: 'nafta-enterprise-integration',
      name: 'Distributed Enterprise System Integration',
      description:
        'Integrated operational management software with 1C:Enterprise accounting systems. Implemented automated data exchange between business subsystems across a distributed network of oil depots and fuel stations.',
      role: 'Software Engineer',
      skills: [
        '1C:Enterprise',
        'ERP Integration',
        'Enterprise System Integration',
        'Distributed Business Systems',
        'Data Integration',
        'Data Exchange',
      ],
    },
    {
      id: 'nafta-business-reporting',
      name: 'Financial, Management & Tax Reporting',
      description:
        'Developed automated financial, operational, management, and statutory tax reporting solutions. Consolidated information from business subsystems to support reporting and financial analysis across the organization.',
      role: 'Software Engineer',
      skills: [
        'Business Reporting',
        'Financial Reporting',
        'Management Reporting',
        'Tax Reporting',
        'Data Consolidation',
        'Reporting Automation',
      ],
    },
    {
      id: 'nafta-cost-and-payroll',
      name: 'Cost Analysis & Payroll Automation',
      description:
        'Developed software functionality for expense accounting, operational cost analysis, payroll calculation, and salary accounting, supporting financial management and employee compensation processes.',
      role: 'Software Engineer',
      skills: [
        'Cost Analysis',
        'Expense Accounting',
        'Payroll Processing',
        'Financial Accounting',
        'Management Accounting',
        'Business Process Automation',
      ],
    },
  ],
};
