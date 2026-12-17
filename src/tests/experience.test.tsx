import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import { ResumeExperience } from '../components/blocks/resume-experiences.tsx';
import type { Experience } from '../models/experience.ts';

const experience: Experience = {
  id: 'example',
  companyName: 'Example',
  jobTitle: 'Engineer',
  startDate: new Date('2021-08-01'),
  shotDescription: 'Engineering',
  keyFeatures: ['Feature'],
  skills: ['React', ' SQL ', ''],
  projects: [
    { id: 'ui', name: 'Dashboard', description: 'UI details', skills: ['React'] },
    { id: 'db', name: 'Database', description: 'DB details', skills: ['SQL'] },
  ],
};

vi.mock('../providers/use-resume.ts', () => ({
  useResume: () => ({ resume: { experiences: [experience] } }),
}));

const button = (name: string) => screen.getByRole('button', { name });

it('refreshes an ongoing role when the build date is stale and the tab regains focus', () => {
  vi.useFakeTimers();
  try {
    vi.setSystemTime(new Date('2026-12-17T12:00:00Z'));
    render(<ResumeExperience builtOn="2021-08-01" />);
    expect(screen.getByText(/5 years 4 months/)).toBeVisible();
    vi.setSystemTime(new Date('2027-01-01T00:01:00Z'));
    fireEvent.focus(document.defaultView!);
    expect(screen.getByText(/5 years 5 months/)).toBeVisible();
  } finally {
    vi.useRealTimers();
  }
});

it('combines skills from the role and projects without duplicates or blanks', () => {
  render(<ResumeExperience />);
  const skills = screen.getAllByRole('button', { pressed: false });
  expect(skills.map((skill) => skill.textContent)).toEqual(['React', 'SQL']);
});

it('opens a collapsed role and only expands projects matching selected skills', async () => {
  const user = userEvent.setup();
  render(<ResumeExperience />);
  await user.click(button('Hide more'));
  expect(screen.getByText('Feature')).not.toBeVisible();
  await user.click(button('React'));
  expect(button('React')).toHaveAttribute('aria-pressed', 'true');
  expect(screen.getByText('UI details')).toBeVisible();
  expect(screen.getByText('DB details')).not.toBeVisible();
  await user.click(button('SQL'));
  expect(screen.getByText('DB details')).toBeVisible();
  await user.click(button('React'));
  expect(screen.getByText('UI details')).not.toBeVisible();
  expect(screen.getByText('DB details')).toBeVisible();
});

it('preserves manual expansion when the skill selection changes', async () => {
  const user = userEvent.setup();
  render(<ResumeExperience />);
  await user.click(button('Dashboard'));
  await user.click(button('SQL'));
  await user.click(button('Database'));
  expect(screen.getByText('DB details')).not.toBeVisible();
  await user.click(button('SQL'));
  expect(screen.getByText('UI details')).toBeVisible();
});
