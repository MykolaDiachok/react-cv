import type { Experience } from '../../models/experience.ts';

export const Digma: Experience = {
  id: 'digma',
  jobTitle: 'Head of Software Development to Chief Information Officer (CIO)',
  careerNote: 'I continued project work for Digma while employed at Agromars.',
  companyName: 'Digma',
  companyNameLocal: 'Дігма',
  companyDescription:
    'Food manufacturing, distribution, and retail company operating multiple subsidiaries, supermarkets, and retail outlets.',
  location: 'Kharkiv, Ukraine',
  link: 'https://digma.ua/',
  startDate: new Date('2008-07-01'),
  endDate: new Date('2011-10-01'),

  shotDescription: `
    Joined Digma as a software developer, progressed to Head of
    Software Development, and was promoted to Chief Information
    Officer (CIO) within the first few months.
    Led a multidisciplinary IT department of 20 professionals,
    combining hands-on software engineering, enterprise architecture,
    business process automation, business intelligence,
    and IT infrastructure management.
  `.trim(),

  keyFeatures: [
    '**Managed a multidisciplinary IT department of 20 professionals**, including software developers, system engineers, installation technicians, business analysts, and accounting specialists.',

    '**Directed IT strategy and enterprise architecture**, aligning technology development with manufacturing, distribution, and retail business requirements.',

    '**Modernized enterprise accounting systems**, migrating existing solutions to 1C:Enterprise 8.2 and expanding financial and management accounting capabilities.',

    '**Developed Business Intelligence and analytical reporting solutions** using Microsoft SQL Server Analysis Services (SSAS) and OLAP cubes.',

    '**Designed and developed corporate web applications** using ASP.NET and JavaScript.',

    '**Developed retail automation software** for tobacco kiosks, supermarkets, and other retail outlets.',

    '**Developed mobile inventory management solutions** using Windows CE, ASP.NET APIs, and web-based administration interfaces.',

    '**Automated sales representative workflows**, including customer order collection and centralized processing.',

    '**Implemented Electronic Data Interchange (EDI)** with external providers, including Comarch and Excite.',

    '**Designed and implemented centralized discount and loyalty processing systems**, supporting retail discounts and customer bonuses.',

    '**Analyzed and optimized food manufacturing business processes**, integrating production operations with accounting and management systems.',

    '**Integrated subsidiaries and retail outlets into a unified corporate network** and implemented infrastructure virtualization.',

    '**Implemented ITIL-based service management processes**, improving IT support operations.',

    '**Developed telephone call monitoring and analysis solutions** to support operational reporting.',
  ],

  skills: [
    'C#',
    '.NET',
    'ASP.NET',
    'JavaScript',
    'Microsoft SQL Server',
    'SQL Server Analysis Services (SSAS)',
    'OLAP',
    'Business Intelligence',
    '1C:Enterprise 8.2',
    'Windows CE',
    'API Development',
    'Mobile Application Development',
    'Electronic Data Interchange (EDI)',
    'ERP Development',
    'ERP Integration',
    'Enterprise Architecture',
    'System Integration',
    'Data Integration',
    'Financial Accounting',
    'Management Accounting',
    'Business Reporting',
    'Business Process Automation',
    'Retail Automation',
    'Manufacturing Automation',
    'Inventory Management',
    'Point of Sale (POS)',
    'Loyalty Systems',
    'Infrastructure Management',
    'Virtualization',
    'ITIL',
    'IT Service Management',
    'IT Strategy',
    'IT Leadership',
    'Team Management',
    'Digital Transformation',
  ],

  projects: [
    {
      id: 'digma-enterprise-erp',
      name: 'Enterprise ERP & Accounting Modernization',
      description:
        'Modernized enterprise financial and management accounting systems by migrating existing solutions to 1C:Enterprise 8.2. Integrated accounting functionality with manufacturing, distribution, and retail business processes.',
      role: 'CIO / Software Engineer',
      skills: [
        '1C:Enterprise 8.2',
        'ERP Development',
        'ERP Migration',
        'ERP Integration',
        'Financial Accounting',
        'Management Accounting',
        'Business Process Automation',
      ],
    },
    {
      id: 'digma-business-intelligence',
      name: 'Business Intelligence & OLAP Reporting',
      description:
        'Developed analytical reporting solutions based on Microsoft SQL Server Analysis Services and OLAP cubes. Enabled multidimensional analysis of business data to support management reporting and decision-making across manufacturing, distribution, and retail operations.',
      role: 'CIO / Software Engineer',
      skills: [
        'Microsoft SQL Server',
        'SQL Server Analysis Services (SSAS)',
        'OLAP',
        'Business Intelligence',
        'Multidimensional Data Analysis',
        'Business Reporting',
        'Data Integration',
      ],
    },
    {
      id: 'digma-retail-automation',
      name: 'Retail & Point-of-Sale Automation',
      description:
        'Developed retail automation software supporting different retail formats, from small tobacco kiosks to supermarkets. Integrated retail operations with centralized enterprise accounting and management systems.',
      role: 'CIO / Software Engineer',
      skills: [
        'Point of Sale (POS)',
        'Retail Automation',
        'Business Process Automation',
        'ERP Integration',
        'System Integration',
        'Sales Management',
      ],
    },
    {
      id: 'digma-mobile-inventory',
      name: 'Mobile Inventory Management System',
      description:
        'Designed and developed a mobile inventory management system consisting of a Windows CE client, ASP.NET API, and ASP.NET web administration interface. Integrated mobile inventory operations with centralized enterprise systems.',
      role: 'CIO / Software Engineer',
      skills: [
        'C#',
        'Windows CE',
        'ASP.NET',
        'API Development',
        'Mobile Application Development',
        'Inventory Management',
        'System Integration',
      ],
    },
    {
      id: 'digma-sales-automation',
      name: 'Sales Representative Automation',
      description:
        'Developed a centralized system for collecting and processing customer orders submitted by sales representatives, supporting sales and distribution workflows.',
      role: 'CIO / Software Engineer',
      skills: [
        'Sales Automation',
        'Order Management',
        'Business Process Automation',
        'Data Integration',
        'Distribution Management',
      ],
    },
    {
      id: 'digma-edi-integration',
      name: 'Electronic Data Interchange (EDI) Platform',
      description:
        'Developed and implemented automated electronic document and business data exchange with external partners through EDI providers, including Comarch and Excite. Integrated external data exchange with enterprise business and accounting systems.',
      role: 'CIO / Software Engineer',
      skills: [
        'Electronic Data Interchange (EDI)',
        'Comarch',
        'Excite',
        'B2B Integration',
        'Data Exchange',
        'Document Automation',
        'System Integration',
      ],
    },
    {
      id: 'digma-loyalty-processing',
      name: 'Centralized Loyalty & Discount Processing Center',
      description:
        'Designed, developed, and launched a centralized processing system responsible for calculating retail discounts and customer bonuses across the retail network.',
      role: 'CIO / Software Engineer',
      skills: [
        'Loyalty Systems',
        'Discount Processing',
        'Business Rules',
        'Retail Automation',
        'Centralized Processing',
        'System Integration',
      ],
    },
    {
      id: 'digma-manufacturing-automation',
      name: 'Food Manufacturing Process Automation',
      description:
        'Analyzed, documented, optimized, and automated business processes in food manufacturing. Integrated manufacturing operations with enterprise accounting and management systems.',
      role: 'Chief Information Officer (CIO)',
      skills: [
        'Manufacturing Automation',
        'Business Process Analysis',
        'Business Process Optimization',
        'Management Accounting',
        'ERP Integration',
      ],
    },
    {
      id: 'digma-corporate-web',
      name: 'Corporate Web Applications',
      description:
        'Developed corporate websites and web applications using ASP.NET and JavaScript, supporting business operations and corporate information services.',
      role: 'Software Engineer / CIO',
      skills: ['C#', 'ASP.NET', 'JavaScript', 'Web Application Development'],
    },
    {
      id: 'digma-telephony-analytics',
      name: 'Telephone Call Analysis System',
      description:
        'Developed a telephone call monitoring and analysis system supporting operational analysis and management reporting.',
      role: 'CIO / Software Engineer',
      skills: [
        'Data Analysis',
        'Telephony Integration',
        'Business Reporting',
        'Process Automation',
      ],
    },
    {
      id: 'digma-infrastructure',
      name: 'Corporate IT Infrastructure & Virtualization',
      description:
        'Led the integration of subsidiaries, supermarkets, and retail outlets into a unified corporate network. Implemented infrastructure virtualization and managed the supporting IT engineering and technical installation teams.',
      role: 'Chief Information Officer (CIO)',
      skills: [
        'IT Infrastructure',
        'Corporate Networking',
        'Virtualization',
        'Infrastructure Management',
        'Enterprise Architecture',
        'IT Leadership',
      ],
    },
    {
      id: 'digma-it-service-management',
      name: 'IT Service Management & ITIL Implementation',
      description:
        'Implemented ITIL-based IT service management processes and reorganized technical support operations to support the needs of a distributed enterprise.',
      role: 'Chief Information Officer (CIO)',
      skills: [
        'ITIL',
        'IT Service Management',
        'Technical Support',
        'Process Optimization',
        'Team Management',
        'IT Operations',
      ],
    },
  ],
};
