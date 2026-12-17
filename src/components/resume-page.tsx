import { Component, Fragment } from 'react';
import { ResumeProvider } from '../providers/resume-provider.tsx';
import { ResumeHeader } from './blocks/resume-header.tsx';
import { ResumeDescription } from './blocks/resume-description.tsx';
import { ResumeEducation } from './blocks/resume-education.tsx';
import { ResumeExperience } from './blocks/resume-experiences.tsx';

export class ResumePage extends Component {
  render() {
    return (
      <Fragment>
        <div className="min-h-screen bg-slate-950 text-slate-100">
          <ResumeProvider>
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <section className="md:col-start-1 md:row-start-1">
                  <ResumeHeader />
                  <ResumeEducation />
                </section>

                <aside className="md:col-start-2 md:row-start-1">
                  <ResumeDescription />
                </aside>

                <section className="col-span-full">
                  <ResumeExperience />
                </section>
              </div>
            </main>
          </ResumeProvider>
        </div>
      </Fragment>
    );
  }
}
