import { ResumeProvider } from '../providers/resume-provider.tsx';
import { ResumeHeader } from './blocks/resume-header.tsx';
import { ResumeDescription } from './blocks/resume-description.tsx';
import { ResumeEducation } from './blocks/resume-education.tsx';
import { ResumeExperience } from './blocks/resume-experiences.tsx';

export const ResumePage = ({ builtOn }: { builtOn: string }) => (
  <ResumeProvider>
    <main className="shell pb-20">
      <ResumeHeader />
      <div className="grid items-start gap-10 pt-8 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-14 lg:pt-10">
        <section className="min-w-0">
          <ResumeExperience builtOn={builtOn} />
        </section>
        <aside className="min-w-0 space-y-9">
          <ResumeDescription />
          <ResumeEducation />
        </aside>
      </div>
    </main>
  </ResumeProvider>
);
