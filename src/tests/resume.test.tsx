import { expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ResumeProjects } from '../components/blocks/resume-projects.tsx';
import { SiteHeader } from '../components/shared/site-header.tsx';
import { calculateDuration, formatResumeDate } from '../resume-dates.ts';

it('uses UTC months for CV dates and durations', () => {
  const start = new Date('2021-08-01');
  expect(formatResumeDate(start)).toBe('Aug 2021');
  expect(calculateDuration(start, new Date('2022-03-01'))).toBe('7 months');
});

it('initializes language controls without App', async () => {
  render(<SiteHeader />);
  await userEvent.click(screen.getByRole('button', { name: 'EN' }));
});

it('reveals the last project detail and hides it again', async () => {
  render(
    <ResumeProjects
      showDetails
      projects={[
        {
          id: 'one',
          name: 'Example',
          description: 'Long description. '.repeat(150),
          impact: 'Final detail',
        },
      ]}
    />,
  );
  const button = screen.getByRole('button', { name: 'Example' });
  const detail = () => screen.getByText('Final detail');
  expect(detail()).not.toBeVisible();
  await userEvent.click(button);
  expect(button).toHaveAttribute('aria-expanded', 'true');
  expect(detail()).toBeVisible();
  await userEvent.click(button);
  expect(detail()).not.toBeVisible();
});
