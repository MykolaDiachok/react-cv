import { useResume } from '../../providers/use-resume.ts';
import { MarkdownRenderer } from '../shared/markdown-renderer.tsx';

export const ResumeDescription = () => {
  const { resume } = useResume();
  return (
    <section>
      <h2 id="ai-engineering" className="text-xl">
        AI Engineering &amp; Automation
      </h2>
      <p className="text-sm text-slate-300">Current work at {resume.ai.employer}</p>
      <ul className="space-y-4 text-sm">
        {resume.ai.projects.map((project) => (
          <li key={project.id}>
            <h3 className="mb-1 text-base">{project.name}</h3>
            <span className="text-xs font-medium text-teal-300">{project.maturity}</span>
            <p className="mt-1 text-slate-300">{project.description}</p>
            <p className="text-xs leading-5 text-slate-400">{project.skills.join(' · ')}</p>
          </li>
        ))}
      </ul>
      <h2 className="mt-9">Technical skills</h2>
      <p className="text-sm leading-6 text-slate-300">
        {resume.skills.map((skill) => skill.name).join(' · ')}
      </p>
      <div className="prose prose-invert prose-sm prose-slate prose-strong:text-slate-100 prose-li:marker:text-teal-400">
        <MarkdownRenderer content={resume.description ?? ''} />
      </div>
      <h2 className="mt-9">Languages</h2>
      <dl className="space-y-2 text-sm">
        {resume.languages?.map(({ name, proficiency }) => (
          <div key={name} className="flex justify-between">
            <dt>{name}</dt>
            <dd className="capitalize text-slate-400">{proficiency}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
};
