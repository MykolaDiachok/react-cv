import { calculateDuration, formatResumeDate } from '../../resume-dates.ts';
import { useResume } from '../../providers/use-resume.ts';
import { Fragment, useState } from 'react';
import { MarkdownRenderer } from '../shared/markdown-renderer.tsx';
import { Skills } from '../shared/skills.tsx';
import { ResumeProjects } from './resume-projects.tsx';

type ProjectWithSkills = { skills?: string[] | null }; // narrow helper type keeps aggregator lean

type ProjectWithSkillsAndName = ProjectWithSkills & { name?: string };

const collectUniqueSkills = (
  experienceSkills?: string[] | null,
  projects?: Array<ProjectWithSkillsAndName | null | undefined> | null,
): string[] => {
  const orderedSkills: string[] = [];
  const seen = new Set<string>();

  const addSkill = (skill?: string) => {
    if (!skill) return;
    const trimmed = skill.trim();
    if (!trimmed || seen.has(trimmed)) return;
    seen.add(trimmed);
    orderedSkills.push(trimmed);
  };

  for (const skill of experienceSkills ?? []) {
    addSkill(skill);
  }

  for (const project of projects ?? []) {
    if (!project?.skills) continue;
    for (const skill of project.skills) {
      addSkill(skill);
    }
  }

  return orderedSkills;
};

export const ResumeExperience = () => {
  const { resume } = useResume();
  const { experiences } = resume;

  const [expandedIndices, setExpandedIndices] = useState<Set<number>>(new Set([0]));
  const [selectedSkills, setSelectedSkills] = useState<Record<number, Set<string>>>({});

  if (!experiences?.length) return;

  const toggleFeatures = (index: number) => {
    setExpandedIndices((previousIndices) => {
      const newIndices = new Set(previousIndices);
      if (newIndices.has(index)) {
        newIndices.delete(index);
      } else {
        newIndices.add(index);
      }
      return newIndices;
    });
  };

  return (
    <Fragment>
      <div className="mt-10">
        <h2 className="text-2xl font-semibold tracking-tight text-gray-900 dark:text-gray-100 mb-4">
          Experience
        </h2>
        <section className="text-left">
          <ul className="space-y-4">
            {experiences.map((exp, index) => {
              const isExpanded = expandedIndices.has(index);
              const hasKeyFeatures = !!exp.keyFeatures && exp.keyFeatures.length > 0;
              const aggregatedSkills = collectUniqueSkills(exp.skills, exp.projects);
              const skillsForExperience = selectedSkills[index] ?? new Set<string>();

              return (
                <li
                  key={index}
                  className="rounded-xl bg-white/80 dark:bg-gray-900/40 px-4 py-3 sm:px-5 sm:py-4"
                >
                  <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                          {exp.jobTitle}
                        </h3>
                        <span className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                          {formatResumeDate(exp.startDate)} –{' '}
                          {exp.endDate ? formatResumeDate(exp.endDate) : 'Present'}
                          {' ('}
                          {calculateDuration(exp.startDate, exp.endDate)}
                          {')'}
                        </span>
                      </div>
                      <p
                        className="mt-1 text-sm font-medium text-teal-700 dark:text-teal-300"
                        title={exp.companyDescription}
                      >
                        {exp.companyName} {exp.companyNameLocal ? `(${exp.companyNameLocal})` : ''}{' '}
                        {exp.location ? `— ${exp.location}` : ''}
                      </p>
                      {exp.link && (
                        <p className="mt-1 text-xs sm:text-sm">
                          <a
                            href={exp.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-teal-600 dark:text-teal-400 hover:underline"
                          >
                            Visit website
                          </a>
                        </p>
                      )}
                      <div className="mt-3 prose prose-sm dark:prose-invert max-w-none">
                        <MarkdownRenderer content={exp.shotDescription} />
                      </div>

                      {hasKeyFeatures && (
                        <div className="mt-3">
                          <button
                            type="button"
                            aria-expanded={isExpanded}
                            onClick={() => toggleFeatures(index)}
                            className="btn-link bg-transparent border-none"
                          >
                            {isExpanded ? 'Hide more' : 'More'}
                          </button>

                          <div hidden={!isExpanded} className="mt-3">
                            <div className="prose prose-sm dark:prose-invert max-w-none">
                              <ul className="list-disc list-outside space-y-1 pl-5">
                                {exp.keyFeatures!.map((feature, index_) => (
                                  <li key={index_}>
                                    <MarkdownRenderer content={feature} />
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div className="mt-3">
                              <ResumeProjects
                                projects={exp.projects ?? []}
                                experienceRole={exp.jobTitle}
                                highlightedSkills={[...skillsForExperience]}
                              />
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                    {aggregatedSkills.length > 0 && (
                      <div className="w-full lg:w-64 xl:w-72">
                        <Skills
                          skills={aggregatedSkills}
                          selectedSkills={skillsForExperience}
                          onToggle={(skill) => {
                            const selection = new Set(skillsForExperience);
                            if (selection.has(skill)) selection.delete(skill);
                            else selection.add(skill);
                            setSelectedSkills((previous) => ({ ...previous, [index]: selection }));
                            if (selection.size > 0) {
                              setExpandedIndices((previousIndices) => {
                                const newIndices = new Set(previousIndices);
                                newIndices.add(index);
                                return newIndices;
                              });
                            }
                          }}
                        />
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </Fragment>
  );
};
