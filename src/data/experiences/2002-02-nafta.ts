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
Developed and integrated enterprise accounting and business management solutions for a regional network of oil depots and fuel stations using **1C:Enterprise**.

- Developed and customized financial and management accounting systems.
- Integrated operational management software with 1C:Enterprise accounting systems.
- Implemented automated data exchange between business and accounting subsystems.
- Developed financial, operational, and management reporting across business units.
- Automated statutory tax reporting and regulatory reporting processes.
- Implemented cost analysis and expense accounting functionality.
- Developed payroll calculation and salary accounting functionality.
`.trim(),
};
