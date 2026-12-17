import { useResume } from '../../providers/use-resume.ts';
import mykolaUrl from '../../assets/mykola-icon.png?url';

const pdfUrl = import.meta.env.BASE_URL.replace(/\/?$/, '/') + 'resume.pdf';

export const ResumeHeader = () => {
  const { resume } = useResume();
  const { name, title, email, phone, summary, profiles, workAuthorization } = resume;
  return (
    <header className="grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-5 border-b border-slate-800 py-8 sm:gap-x-8 sm:py-12 lg:grid-cols-[auto_1fr_auto]">
      <img
        src={mykolaUrl}
        alt={name}
        className="size-20 rounded-2xl bg-slate-800 object-cover ring-1 ring-slate-700 sm:size-36 sm:row-span-2 lg:size-44"
        fetchPriority="high"
      />
      <div className="sm:self-end">
        <h1 className="mb-1 text-[1.65rem] font-semibold tracking-tight sm:text-5xl lg:text-6xl">
          {name}
        </h1>
        <p className="m-0 text-sm font-medium text-teal-300 sm:text-xl">{title}</p>
      </div>
      <div className="col-span-full m-0 max-w-xl text-[15px] leading-relaxed text-slate-300 sm:col-span-1 sm:col-start-2 sm:self-start sm:text-base">
        <p>{summary}</p>
        <p className="m-0 text-sm font-medium text-slate-200">
          {resume.specialization.join(' · ')}
        </p>
      </div>
      <div className="col-span-full flex flex-wrap items-center gap-x-5 gap-y-2 text-sm lg:col-start-3 lg:row-start-1 lg:row-span-2 lg:grid lg:gap-3 lg:border-l lg:border-slate-700 lg:pl-8">
        <span className="text-slate-200">{resume.location}</span>
        {workAuthorization && <span className="text-slate-300">{workAuthorization}</span>}
        <a className="text-slate-200" href={'mailto:' + email}>
          {email}
        </a>
        {phone && (
          <a className="text-slate-200" href={'tel:' + phone.replaceAll(' ', '')}>
            {phone}
          </a>
        )}
        <div className="flex gap-5 font-medium">
          <a href={profiles.linkedIn} rel="noopener noreferrer">
            LinkedIn ↗
          </a>
          <a href={profiles.github} rel="noopener noreferrer">
            GitHub ↗
          </a>
        </div>
        <a
          href={pdfUrl}
          download={name.replaceAll(' ', '-') + '-CV.pdf'}
          className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-teal-300 px-4 font-semibold text-slate-950 hover:bg-teal-200 hover:text-slate-950 hover:no-underline sm:w-auto"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4" />
          </svg>
          Download PDF
        </a>
        <a className="lg:hidden" href="#ai-engineering">
          AI Engineering &amp; Automation ↓
        </a>
      </div>
    </header>
  );
};
