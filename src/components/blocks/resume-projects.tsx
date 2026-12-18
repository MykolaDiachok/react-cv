import React, { Fragment, useId, useMemo, useState } from 'react';
import { MarkdownRenderer } from '../shared/markdown-renderer.tsx';
import type { Project } from '../../models/project.ts';

type ResumeProjectProperties = {
  projects: Project[];
  experienceRole?: string;
  highlightedSkills?: string[];
  showDetails?: boolean;
};

const normalizeRole = (role?: string) => (role ?? '').trim().toLowerCase();

export const ResumeProjects: React.FC<ResumeProjectProperties> = ({
  projects,
  experienceRole,
  highlightedSkills = [],
  showDetails = false,
}) => {
  const projectListId = useId();
  const [expandedByUser, setExpandedByUser] = useState<Set<number>>(new Set());
  const [manuallyCollapsed, setManuallyCollapsed] = useState<Set<number>>(new Set());

  const normalizedExperienceRole = useMemo(() => normalizeRole(experienceRole), [experienceRole]);

  const highlightedIndices = useMemo(() => {
    if (highlightedSkills.length === 0) return new Set<number>();
    const normalizedSkills = new Set(
      highlightedSkills.map((skill) => skill.trim().toLowerCase()).filter(Boolean),
    );
    const indices = new Set<number>();

    let projectIndex = 0;
    for (const project of projects) {
      for (const skill of project.skills ?? []) {
        const normalizedSkill = skill.trim().toLowerCase();
        if (normalizedSkills.has(normalizedSkill)) {
          indices.add(projectIndex);
          break;
        }
      }
      projectIndex += 1;
    }

    return indices;
  }, [highlightedSkills, projects]);

  const toggleDescription = (index: number) => {
    const isAutoExpanded = highlightedIndices.has(index) && !manuallyCollapsed.has(index);
    const isUserExpanded = expandedByUser.has(index);
    const isCurrentlyExpanded = isAutoExpanded || isUserExpanded;

    if (isCurrentlyExpanded) {
      setExpandedByUser((previous) => {
        const clone = new Set(previous);
        clone.delete(index);
        return clone;
      });

      if (isAutoExpanded) {
        setManuallyCollapsed((previous) => new Set(previous).add(index));
      }
    } else {
      setExpandedByUser((previous) => new Set(previous).add(index));
      setManuallyCollapsed((previous) => {
        if (!previous.has(index)) return previous;
        const clone = new Set(previous);
        clone.delete(index);
        return clone;
      });
    }
  };

  if (projects.length === 0) {
    return;
  }

  return (
    <Fragment>
      {!showDetails && <h2 className="text-base font-semibold mt-4 mb-2">Projects</h2>}
      <section className="text-left">
        <div className="pl-0 sm:pl-1">
          <ul className="space-y-4">
            {projects.map((project, index) => {
              const isAutoExpanded = highlightedIndices.has(index) && !manuallyCollapsed.has(index);
              const isExpanded = isAutoExpanded || expandedByUser.has(index);
              const normalizedProjectRole = normalizeRole(project.role);
              const shouldShowRole =
                normalizedProjectRole.length > 0 &&
                normalizedProjectRole !== normalizedExperienceRole;
              const doesMatchHighlightedSkill = highlightedIndices.has(index);
              const detailsId = `${projectListId}-details-${index}`;

              return (
                <li
                  key={project.id}
                  className={`rounded-2xl border border-slate-700 bg-slate-900 p-5 transition-colors ${
                    doesMatchHighlightedSkill ? 'ring-1 ring-teal-400' : 'hover:border-teal-400'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    aria-controls={detailsId}
                    onClick={() => toggleDescription(index)}
                    className={`btn-link flex items-center justify-between gap-3 w-full bg-transparent border-none text-left ${
                      doesMatchHighlightedSkill ? 'text-teal-300' : ''
                    }`}
                  >
                    <div className="flex flex-wrap items-baseline gap-2 min-w-0 text-left">
                      <span className="text-base font-semibold text-slate-100 break-words">
                        {project.name}
                        {project.maturity && (
                          <span className="ml-2 text-sm text-teal-300">{project.maturity}</span>
                        )}
                      </span>

                      {shouldShowRole && (
                        <Fragment>
                          <span
                            aria-hidden="true"
                            className="text-xs text-slate-400 shrink-0 whitespace-nowrap"
                          >
                            ·
                          </span>
                          <span className="text-xs text-slate-400 break-words">
                            <span className="text-slate-400">Role:</span> {project.role}
                          </span>
                        </Fragment>
                      )}
                    </div>
                    <span className="flex shrink-0 items-center gap-2">
                      {showDetails && project.caseStudy && (
                        <span className="text-xs">
                          {isExpanded ? 'Hide details' : 'Show details'}
                        </span>
                      )}
                      <span aria-hidden="true" className="text-xl">
                        {isExpanded ? '−' : '+'}
                      </span>
                    </span>
                  </button>

                  {showDetails && project.caseStudy && (
                    <dl className="mt-3 space-y-2 text-sm leading-6 text-slate-300">
                      <div>
                        <dt className="inline font-semibold text-slate-100">Problem </dt>
                        <dd className="inline">{project.caseStudy.problem}</dd>
                      </div>
                      <div>
                        <dt className="inline font-semibold text-slate-100">Solution </dt>
                        <dd className="inline">{project.description}</dd>
                      </div>
                      <div>
                        <dt className="inline font-semibold text-slate-100">Outcome </dt>
                        <dd className="inline">{project.caseStudy.outcome}</dd>
                      </div>
                    </dl>
                  )}

                  <div id={detailsId} hidden={!isExpanded} className="mt-3">
                    {!(showDetails && project.caseStudy) && (
                      <div
                        className={`rounded-xl border border-slate-800 bg-slate-950/60 p-4 ${
                          doesMatchHighlightedSkill ? 'shadow-inner shadow-teal-500/10' : ''
                        }`}
                      >
                        <div className="prose prose-sm prose-invert prose-slate max-w-none">
                          <MarkdownRenderer content={project.description} />
                        </div>
                      </div>
                    )}

                    {showDetails && (
                      <div className="mt-4 space-y-4">
                        {(project.skills?.length ?? 0) > 0 && (
                          <div>
                            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                              Skills
                            </p>
                            <div className="mt-1 flex flex-wrap gap-1.5">
                              {[
                                ...new Set(
                                  (project.skills ?? [])
                                    .map((skill) => skill.trim())
                                    .filter((skill) => skill.length > 0),
                                ),
                              ].map((skill) => (
                                <span
                                  key={skill}
                                  className="rounded-full border border-teal-800 px-2 py-0.5 text-xs text-teal-200"
                                >
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        {(project.achievements?.length ?? 0) > 0 && (
                          <div>
                            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                              Key achievements
                            </p>
                            <ul className="mt-1 list-disc pl-5 text-sm text-slate-200">
                              {(project.achievements ?? []).map((achievement, achievementIndex) => (
                                <li key={achievementIndex}>
                                  <MarkdownRenderer content={achievement} />
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {project.impact && (
                          <div>
                            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                              Impact
                            </p>
                            <div className="mt-1 prose prose-sm prose-invert prose-slate max-w-none">
                              <MarkdownRenderer content={project.impact} />
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </Fragment>
  );
};
