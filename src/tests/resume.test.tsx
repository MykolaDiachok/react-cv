import { expect, it, vi } from 'vitest';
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

it.each([
  ['2024-01-01', '2024-01-12', '1 month'],
  ['2023-12-01', '2024-12-01', '1 year'],
  ['2021-10-15', '2024-02-14', '2 years 3 months'],
])('calculates the duration from %s to %s', (start, end, expected) => {
  expect(calculateDuration(new Date(start), new Date(end))).toBe(expected);
});

it('uses the current UTC date for an ongoing role', () => {
  vi.useFakeTimers();
  try {
    vi.setSystemTime(new Date('2025-03-01T00:15:00Z'));
    expect(calculateDuration(new Date('2024-02-01'))).toBe('1 year 1 month');
  } finally {
    vi.useRealTimers();
  }
});

it('marks the active page and offers an email link', () => {
  render(<SiteHeader current="Projects" />);
  expect(screen.getByRole('link', { name: 'Projects' })).toHaveAttribute('aria-current', 'page');
  expect(screen.getByRole('link', { name: 'Email Mykola' }).getAttribute('href')).toMatch(
    /^mailto:/,
  );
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
