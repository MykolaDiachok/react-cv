import React from 'react';
import { ResumeProvider } from '../../providers/resume-provider.tsx';
import { useResume } from '../../providers/use-resume.ts';
import { ResumeProjects } from '../blocks/resume-projects.tsx';
import { SiteHeader } from '../shared/site-header.tsx';
import { MarkdownRenderer } from '../shared/markdown-renderer.tsx';

export const ProjectPage: React.FC = () => (
  <ResumeProvider>
    <ProjectPageBody />
  </ResumeProvider>
);

const ProjectPageBody: React.FC = () => {
  const headingId = 'project-workspace-heading';
  const { resume } = useResume();
  const topLevelProjects = resume.projects ?? [];
  const hasProjects = topLevelProjects.length > 0;
  const introMarkdown =
    'Independent projects in retail, automation and robotics. Select a project to see what I built, how it works and the results.';

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <SiteHeader current="Projects" />
      <main className="shell pt-9 pb-24 text-left" aria-labelledby={headingId}>
        <article aria-labelledby={headingId} className="min-w-0">
          <header>
            <p className="text-xs uppercase tracking-[0.2em] text-teal-300">Projects</p>
            <h1
              id={headingId}
              className="mt-2 text-4xl tracking-tight font-semibold text-slate-100"
            >
              Project Portfolio
            </h1>
            <div className="mt-2 max-w-3xl text-slate-300">
              <MarkdownRenderer content={introMarkdown} />
            </div>
          </header>

          {hasProjects ? (
            <div className="mt-6 space-y-10">
              <section aria-label="Cross-company initiatives" className="space-y-3">
                <ResumeProjects projects={topLevelProjects} showDetails />
              </section>
            </div>
          ) : (
            <p className="mt-6 text-sm text-slate-300">
              Project details will appear here once added to the resume data source.
            </p>
          )}
        </article>
      </main>
    </div>
  );
};
