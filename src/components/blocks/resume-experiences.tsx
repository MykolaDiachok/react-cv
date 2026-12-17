import { calculateDuration, formatPeriod } from '../../resume-dates.ts';
import { useResume } from '../../providers/use-resume.ts';
import { Fragment, useState, useSyncExternalStore } from 'react';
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

const today = () => new Date().toISOString().slice(0, 10);
const subscribeToFocus = (refresh: () => void) => {
  window.addEventListener('focus', refresh);
  return () => window.removeEventListener('focus', refresh);
};

export const ResumeExperience = ({ builtOn }: { builtOn?: string }) => {
  // Hydrate with the static page's date, then refresh ongoing roles on the client.
  const asOf = useSyncExternalStore(subscribeToFocus, today, () => builtOn ?? today());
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
      <div className="min-w-0">
        <h2>Experience</h2>
        <section className="text-left">
          <ul className="space-y-5">
            {experiences.map((exp, index) => {
              const isExpanded = expandedIndices.has(index);
              const hasKeyFeatures = !!exp.keyFeatures && exp.keyFeatures.length > 0;
              const aggregatedSkills = collectUniqueSkills(exp.skills, exp.projects);
              const skillsForExperience = selectedSkills[index] ?? new Set<string>();

              return (
                <li
                  key={exp.id}
                  className="rounded-2xl border border-slate-800 bg-slate-900 p-5 sm:p-6"
                >
                  <div className="flex flex-col gap-5">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                        <h3 className="mb-0 text-lg font-semibold text-slate-100">
                          {exp.jobTitle}
                        </h3>
                        <span className="text-xs sm:text-sm text-slate-400">
                          {formatPeriod(exp.startDate, exp.endDate)}
                          {' ('}
                          {calculateDuration(exp.startDate, exp.endDate ?? new Date(asOf))}
                          {')'}
                        </span>
                      </div>
                      <p className="text-sm text-slate-400" title={exp.companyDescription}>
                        {exp.link ? (
                          <a
                            href={exp.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-semibold"
                          >
                            {exp.companyName} ↗
                          </a>
                        ) : (
                          <span className="font-semibold text-teal-300">{exp.companyName}</span>
                        )}{' '}
                        {exp.companyNameLocal && exp.companyNameLocal !== exp.companyName
                          ? '(' + exp.companyNameLocal + ')'
                          : ''}{' '}
                        {exp.location && ' · ' + exp.location}
                      </p>
                      {exp.careerNote && <p className="text-sm text-slate-300">{exp.careerNote}</p>}
                      {exp.shotDescription && (
                        <div className="mt-3 prose prose-sm prose-invert prose-slate max-w-none">
                          <MarkdownRenderer content={exp.shotDescription} />
                        </div>
                      )}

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
                            <div className="prose prose-sm prose-invert prose-slate max-w-none">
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
                      <div className="w-full">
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
