import { execFileSync } from 'node:child_process';
import type { APIRoute } from 'astro';
import { cvEn as cv } from '../data/cv-en.ts';
import type { Project } from '../models/project.ts';

const isCommitSha = (value: string | undefined) => /^[\da-f]{40}$/i.test(value ?? '');
const isoDate = (date: Date) => date.toISOString().slice(0, 10);

function sourceCommitSha(): string | undefined {
  const githubSha = process.env.GITHUB_SHA;
  if (githubSha && isCommitSha(githubSha)) return githubSha.toLowerCase();

  try {
    const head = execFileSync('git', ['rev-parse', '--verify', 'HEAD'], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    return isCommitSha(head) ? head.toLowerCase() : undefined;
  } catch {
    return undefined;
  }
}

function publicProject(project: Project) {
  return {
    id: project.id,
    name: project.name,
    description: project.description,
    role: project.role,
    maturity: project.maturity,
    startDate: project.startDate ? isoDate(project.startDate) : undefined,
    endDate: project.endDate ? isoDate(project.endDate) : undefined,
    skills: project.skills ?? [],
  };
}

export const GET: APIRoute = () => {
  const profile = {
    schemaVersion: 1,
    sourceCommitSha: sourceCommitSha(),
    id: cv.id,
    name: cv.name,
    title: cv.title,
    summary: cv.summary,
    description: cv.description,
    location: cv.location,
    workAuthorization: cv.workAuthorization,
    email: cv.email,
    phone: cv.phone,
    profiles: { linkedIn: cv.profiles.linkedIn, github: cv.profiles.github },
    specialization: cv.specialization,
    skills: cv.skills.map(({ id, name }) => ({ id, name })),
    experiences: cv.experiences.map((role) => ({
      id: role.id,
      jobTitle: role.jobTitle,
      companyName: role.companyName,
      companyNameLocal: role.companyNameLocal,
      companyDescription: role.companyDescription,
      location: role.location,
      link: role.link,
      startDate: isoDate(role.startDate),
      // The public contract uses explicit null for ongoing employment.
      // eslint-disable-next-line unicorn/no-null
      endDate: role.endDate ? isoDate(role.endDate) : null,
      description: role.shotDescription,
      careerNote: role.careerNote,
      keyFeatures: role.keyFeatures ?? [],
      skills: role.skills ?? [],
      projects: (role.projects ?? []).map((project) => publicProject(project)),
    })),
    projects: (cv.projects ?? []).map((project) => ({
      ...publicProject(project),
      achievements: project.achievements,
      impact: project.impact,
      caseStudy: project.caseStudy && {
        problem: project.caseStudy.problem,
        outcome: project.caseStudy.outcome,
      },
    })),
    aiProjectIds: cv.ai.projects.map(({ id }) => id),
    education: (cv.educations ?? []).map((school) => ({
      id: school.id,
      institutionName: school.institutionName,
      degree: school.degree,
      startDate: isoDate(school.startDate),
      endDate: school.endDate ? isoDate(school.endDate) : undefined,
      description: school.description,
      location: school.location,
      link: school.link,
    })),
    languages: (cv.languages ?? []).map(({ name, proficiency }) => ({ name, proficiency })),
  };

  return new Response(JSON.stringify(profile, undefined, 2) + '\n', {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
