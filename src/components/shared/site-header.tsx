import { cvEn } from '../../data/cv-en.ts';

const pages = { Resume: '', Projects: 'projects', Contracts: 'contracts' };

export const SiteHeader = ({ current = 'Resume' }: { current?: keyof typeof pages }) => {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
  return (
    <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-900">
      <nav
        className="shell flex min-h-15 items-center justify-between gap-2 sm:min-h-17"
        aria-label="Main"
      >
        <a
          href={base}
          className="hidden text-lg font-semibold tracking-tight text-slate-100 hover:no-underline md:block"
        >
          {cvEn.name}
        </a>
        <div className="flex items-stretch gap-4 self-stretch sm:gap-9">
          {Object.entries(pages).map(([label, path]) => (
            <a
              key={label}
              href={base + path}
              aria-current={label === current ? 'page' : undefined}
              className="flex items-center border-b-2 border-transparent pt-0.5 text-sm font-medium text-slate-300 hover:no-underline aria-[current=page]:border-teal-300 aria-[current=page]:text-teal-300"
            >
              {label}
            </a>
          ))}
        </div>
        <a
          href={'mailto:' + cvEn.email}
          aria-label="Email Mykola"
          className="flex min-h-10 items-center justify-center gap-2 rounded-lg px-2 text-sm font-semibold text-teal-300 hover:no-underline sm:bg-teal-300 sm:px-4 sm:text-slate-950 sm:hover:bg-teal-200 sm:hover:text-slate-950"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
          >
            <rect x="2" y="5" width="20" height="14" rx="3" />
            <path d="m3 7 9 6 9-6" />
          </svg>
          <span className="hidden sm:inline">Get in touch</span>
        </a>
      </nav>
    </header>
  );
};
