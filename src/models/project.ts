export interface Project {
  id: string; // Unique identifier for the project
  name: string;
  description: string;
  startDate?: Date;
  endDate?: Date;
  maturity?: 'Production' | 'Prototype' | 'In development';
  caseStudy?: { problem: string; outcome: string };
  role?: string;
  link?: string;
  teamSize?: number;
  achievements?: string[];
  challenges?: string[];
  impact?: string;
  skills?: string[];
}

export type AiProject = Project & Required<Pick<Project, 'maturity' | 'skills'>>;
