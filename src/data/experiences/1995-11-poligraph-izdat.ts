import type { Experience } from '../../models/experience.ts';

export const poligraphIzdat: Experience = {
  id: 'poligraph-izdat',
  jobTitle: 'Software Engineer',
  companyName: 'Poligraph Izdat',
  companyNameLocal: 'Полиграф Іздат',
  companyDescription:
    'Printing and publishing company specializing in commercial printing and stationery sales.',
  location: 'Kropyvnytskyi, Ukraine',
  startDate: new Date('1995-11-01'),
  endDate: new Date('2000-10-01'),

  shotDescription: `
    Started my software engineering career by developing
    business automation, accounting, and production workflow
    solutions for a printing and publishing company.
    Combined software development with the automation of
    document processing, warehouse operations, and business reporting.
  `.trim(),

  keyFeatures: [
    '**Developed and customized accounting solutions** using 1C:Enterprise to support financial and business operations.',

    '**Automated printing production workflows**, supporting document preparation and repetitive production tasks.',

    '**Developed document and template processing solutions** supporting printing and publishing operations.',

    '**Worked with desktop publishing and graphic design tools**, including CorelDRAW and Adobe Photoshop.',

    '**Developed automated data exchange solutions** between warehouse and accounting systems.',

    '**Automated business reporting** for accounting, warehouse, and operational processes.',

    '**Analyzed business processes and implemented software solutions** to support daily operations.',
  ],

  skills: [
    '1C:Enterprise',
    'Software Development',
    'Business Process Automation',
    'Financial Accounting',
    'Warehouse Management',
    'Inventory Management',
    'Data Exchange',
    'Data Integration',
    'Document Processing',
    'Template Automation',
    'Production Workflow Automation',
    'Business Reporting',
    'CorelDRAW',
    'Adobe Photoshop',
    'Desktop Publishing',
  ],

  projects: [
    {
      id: 'poligraph-accounting',
      name: 'Accounting & Business Automation System',
      description:
        'Developed and customized accounting solutions based on 1C:Enterprise, supporting financial accounting, business operations, and automated reporting.',
      role: 'Software Engineer',
      skills: [
        '1C:Enterprise',
        'Financial Accounting',
        'Business Process Automation',
        'Business Reporting',
      ],
    },
    {
      id: 'poligraph-production-automation',
      name: 'Printing Production & Document Automation',
      description:
        'Developed automation solutions for printing and publishing workflows, including document processing, reusable templates, and production document preparation using desktop publishing and graphic design tools.',
      role: 'Software Engineer',
      skills: [
        'Document Processing',
        'Template Automation',
        'Production Workflow Automation',
        'CorelDRAW',
        'Adobe Photoshop',
        'Desktop Publishing',
      ],
    },
    {
      id: 'poligraph-warehouse-integration',
      name: 'Warehouse Data Exchange & Integration',
      description:
        'Developed automated data exchange solutions between warehouses and accounting systems, supporting inventory accounting, data consolidation, and operational reporting.',
      role: 'Software Engineer',
      skills: [
        'Warehouse Management',
        'Inventory Management',
        'Data Exchange',
        'Data Integration',
        'System Integration',
        'Business Reporting',
      ],
    },
  ],
};
