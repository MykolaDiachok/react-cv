import { useResume } from '../../providers/use-resume.ts';
import { MarkdownRenderer } from '../shared/markdown-renderer.tsx';

export const ResumeDescription = () => {
  const { resume } = useResume();
  return (
    <section>
      <h2>Expertise</h2>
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
