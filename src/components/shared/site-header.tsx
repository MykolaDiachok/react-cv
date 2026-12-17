import { useTranslation } from '../../i18n/index.ts';
import { Fragment } from 'react';

export const SiteHeader = () => {
  const { i18n } = useTranslation();

  const rawBase = import.meta.env.BASE_URL ?? '/';
  const basePath = `${rawBase.replace(/\/$/, '')}/`;
  const withBase = (path: string) => `${basePath}${path.replace(/^\//, '')}`;

  const changeLanguage = async (lng: string) => {
    await i18n.changeLanguage(lng);
  };

  return (
    <Fragment>
      <header className="sticky top-0 z-50 bg-slate-900 text-white px-4 sm:px-8 py-1 shadow-md">
        <nav className="flex flex-wrap items-center justify-between w-full">
          <div className="hidden sm:block">Mykola Diachok</div>
          <div className="flex w-full flex-wrap items-center justify-between gap-x-2 sm:w-auto sm:gap-x-6">
            <a
              href={withBase('/')}
              className="inline-flex min-h-11 min-w-11 items-center justify-center hover:text-teal-300 text-sm sm:text-base"
            >
              Resume
            </a>
            <a
              href={withBase('/projects')}
              className="inline-flex min-h-11 min-w-11 items-center justify-center hover:text-teal-300 text-sm sm:text-base"
            >
              Projects
            </a>
            <a
              href={withBase('/contracts')}
              className="inline-flex min-h-11 min-w-11 items-center justify-center hover:text-teal-300 text-sm sm:text-base"
            >
              Contracts
            </a>

            <div className="flex gap-2 text-sm">
              <button
                onClick={() => changeLanguage('en')}
                className="inline-flex min-h-11 min-w-11 items-center justify-center hover:text-teal-300"
              >
                EN
              </button>
            </div>
          </div>
        </nav>
      </header>
    </Fragment>
  );
};
