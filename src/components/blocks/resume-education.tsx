import { formatResumeDate } from '../../resume-dates.ts';
import { useResume } from '../../providers/use-resume.ts';
import { Fragment } from 'react';

export const ResumeEducation = () => {
  const { resume } = useResume();
  const { educations } = resume;

  if (!educations?.length) return;

  return (
    <Fragment>
      <section className="text-sm text-slate-300">
        <h2>Education</h2>
        <ul className="space-y-5">
          {educations.map((edu, index) => (
            <li className="" key={index}>
              <h3 className="text-base">{edu.degree}</h3>
              <p>
                {edu.institutionName} — {edu.location}
              </p>
              <p>
                {formatResumeDate(edu.startDate)} –{' '}
                {edu.endDate ? formatResumeDate(edu.endDate) : 'Present'}
              </p>
              {edu.description && <p>{edu.description}</p>}
              {edu.link && (
                <p className="mt-1 text-sm">
                  <a
                    href={edu.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-teal-400 hover:underline"
                  >
                    Visit website
                  </a>
                </p>
              )}
            </li>
          ))}
        </ul>
      </section>
    </Fragment>
  );
};
