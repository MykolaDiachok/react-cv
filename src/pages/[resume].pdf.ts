import { createRequire } from 'node:module';
import pdfMake from 'pdfmake';
import type { Content, TDocumentDefinitions } from 'pdfmake/interfaces';
import { cvEn as cv } from '../data/cv-en.ts';
import { formatResumeDate } from '../resume-dates.ts';

pdfMake.addFonts(createRequire(import.meta.url)('pdfmake/fonts/Roboto.js'));

export function getStaticPaths() {
  return ['resume', 'mykola diachok'].map((resume) => ({ params: { resume } }));
}

const teal = '#0f766e';
const muted = '#475569';
const website = 'https://mykoladiachok.github.io/react-cv/';
const period = (start: Date, end?: Date) =>
  formatResumeDate(start) + ' – ' + (end ? formatResumeDate(end) : 'Present');

function section(text: string): Content {
  return { text, fontSize: 13, bold: true, color: teal, margin: [0, 15, 0, 5] };
}

function roles(offset: number, limit?: number): Content[] {
  return cv.experiences.slice(offset, limit).map((role, index): Content => ({
    unbreakable: true,
    margin: [0, 6, 0, 5],
    stack: [
      {
        columns: [
          { text: role.jobTitle + '  /  ' + role.companyName, bold: true, fontSize: 11 },
          { text: period(role.startDate, role.endDate), width: 'auto', color: muted },
        ],
        columnGap: 10,
      },
      ...(offset + index < 6
        ? [{ text: role.shotDescription.trim().replaceAll('**', ''), color: muted }]
        : []),
    ],
  }));
}

function documentDefinition(): TDocumentDefinitions {
  return {
    info: { title: cv.name + ' — ' + cv.title, author: cv.name },
    pageSize: 'A4',
    pageMargins: [42, 38, 42, 48],
    defaultStyle: { fontSize: 11, lineHeight: 1.23, color: '#0f172a' },
    footer: (page, count) => ({
      columns: [
        { text: cv.name, link: website },
        { text: page + ' / ' + count, alignment: 'right' },
      ],
      margin: [42, 12, 42, 0],
      fontSize: 9,
      color: muted,
    }),
    content: [
      { text: cv.name, fontSize: 26, bold: true },
      { text: cv.title, fontSize: 15, color: teal, margin: [0, 0, 0, 7] },
      {
        fontSize: 10,
        text: [
          { text: cv.email, link: 'mailto:' + cv.email },
          ...(cv.phone
            ? [{ text: ' '.repeat(5) + cv.phone, link: 'tel:' + cv.phone.replaceAll(' ', '') }]
            : []),
          { text: '     Online CV', link: website, color: teal },
          { text: '     Projects', link: website + 'projects/', color: teal },
          {
            text: '     LinkedIn',
            link: 'https://www.linkedin.com/in/mykola-d-5999b913',
            color: teal,
          },
          { text: '     GitHub', link: 'https://github.com/MykolaDiachok', color: teal },
        ],
      },
      { text: cv.summary ?? '', margin: [0, 14, 0, 0] },
      section('Core skills'),
      { text: cv.skills.map(({ name }) => (name === '.net' ? '.NET' : name)).join('   ·   ') },
      section('Experience'),
      ...roles(0, 4),
      { text: 'Earlier experience', pageBreak: 'before', fontSize: 15, bold: true, color: teal },
      ...roles(4),
      section('Education'),
      ...(cv.educations ?? []).map((education): Content => ({
        stack: [
          { text: education.degree, bold: true },
          {
            text:
              education.institutionName +
              '   ·   ' +
              period(education.startDate, education.endDate),
            color: muted,
          },
        ],
        margin: [0, 4, 0, 4],
        unbreakable: true,
      })),
      section('Languages'),
      {
        text:
          cv.languages
            ?.map((language) => language.name + ' (' + language.proficiency + ')')
            .join('   ·   ') ?? '',
      },
    ],
  };
}
export async function GET() {
  const buffer = await pdfMake.createPdf(documentDefinition()).getBuffer();
  return new Response(new Uint8Array(buffer), { headers: { 'Content-Type': 'application/pdf' } });
}
