import { Fragment } from 'react';
import { ResumePage } from './components/resume-page.tsx';
import { SiteHeader } from './components/shared/site-header.tsx';

function App({ builtOn }: { builtOn: string }) {
  return (
    <Fragment>
      <SiteHeader />
      <ResumePage builtOn={builtOn} />
    </Fragment>
  );
}

export default App;
