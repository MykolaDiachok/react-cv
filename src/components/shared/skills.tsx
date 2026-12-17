import React, { Fragment } from 'react';

type SkillsProperties = {
  skills: string[];
  title?: string;
  selectedSkills?: Set<string>;
  onToggle?: (skill: string) => void;
};

export const Skills: React.FC<SkillsProperties> = ({
  skills,
  title = 'Skills',
  selectedSkills,
  onToggle,
}) => {
  if (!skills?.length) return;

  return (
    <Fragment>
      <h3 className="text-sm font-semibold text-slate-100 mb-2">{title}</h3>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <div key={skill}>
            {onToggle ? (
              <button
                type="button"
                onClick={() => onToggle(skill)}
                aria-pressed={selectedSkills?.has(skill) ?? false}
                className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                  selectedSkills?.has(skill)
                    ? 'border-teal-300 bg-teal-300 text-slate-950'
                    : 'border-slate-700 bg-slate-800 text-slate-200 hover:border-teal-400'
                }`}
              >
                {skill}
              </button>
            ) : (
              <div className="text-sm text-slate-300">{skill}</div>
            )}
          </div>
        ))}
      </div>
    </Fragment>
  );
};
