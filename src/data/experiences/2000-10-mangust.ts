import type { Experience } from '../../models/experience.ts';

export const mangust: Experience = {
  id: 'mangust',
  jobTitle: 'Software Engineer',
  companyName: 'Mangust',
  companyNameLocal: 'Мангуст',
  companyDescription: 'Provider of accounting software and business process automation solutions.',
  location: 'Kropyvnytskyi, Ukraine',
  startDate: new Date('2000-10-01'),
  endDate: new Date('2002-02-01'),
  shotDescription: `
Developed and implemented business process automation solutions for client companies across multiple industries.

- Business requirements analysis and software customization.
- Financial and management accounting systems.
- Sales management, payroll processing, and production costing.
- Integration of business and accounting subsystems.
- Automated financial and statutory tax reporting.
- Customer-facing software implementation and configuration.
`.trim(),
};
