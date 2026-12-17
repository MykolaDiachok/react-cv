import { createRequire } from 'node:module';
import path from 'node:path';
import type { APIRoute } from 'astro';
import pdfMake from 'pdfmake';
import type { Content, TDocumentDefinitions } from 'pdfmake/interfaces';
import { cvEn as cv } from '../data/cv-en.ts';
import { formatPeriod } from '../resume-dates.ts';

const fonts: { Roboto: Record<'normal' | 'bold' | 'italics' | 'bolditalics', string> } =
  createRequire(import.meta.url)('pdfmake/fonts/Roboto.js');
const fontPaths = new Set(Object.values(fonts.Roboto).map((file) => path.resolve(file)));
pdfMake.setLocalAccessPolicy((file) => fontPaths.has(path.resolve(file)));
pdfMake.setUrlAccessPolicy(() => false);
pdfMake.addFonts(fonts);

export function getStaticPaths() {
  return ['resume', 'mykola diachok'].map((resume) => ({ params: { resume } }));
}

const teal = '#0f766e';
const muted = '#334155';

function section(text: string): Content {
  return { text, fontSize: 13, bold: true, color: teal, margin: [0, 10, 0, 4] };
}

function roles(offset: number, end?: number): Content[] {
  return cv.experiences.slice(offset, end).map((role, index): Content => ({
    unbreakable: true,
    margin: [0, 4, 0, 5],
    stack: [
      {
        text: [
          { text: role.jobTitle + ' | ' + role.companyName, bold: true },
          '   ·   ' + formatPeriod(role.startDate, role.endDate),
        ],
      },
      ...(role.careerNote ? [{ text: role.careerNote, color: muted }] : []),
      ...(offset + index < 6
        ? [
            {
              text: role.shotDescription.trim().replaceAll('**', '').replaceAll('`', ''),
              color: muted,
            },
          ]
        : []),
    ],
  }));
}

function documentDefinition(website: string): TDocumentDefinitions {
  return {
    info: { title: cv.name + ' — ' + cv.title, author: cv.name },
    pageSize: 'A4',
    pageMargins: [40, 35, 40, 38],
    defaultStyle: { fontSize: 10.5, lineHeight: 1.16, color: '#0f172a' },
    footer: (page, count) => ({
      text: cv.name + '   ·   ' + page + ' / ' + count,
      alignment: 'center',
      fontSize: 9,
      color: muted,
    }),
    content: [
      { text: cv.name, fontSize: 23, bold: true },
      { text: cv.title, fontSize: 15, color: teal, margin: [0, 0, 0, 4] },
      {
        fontSize: 10,
        text: [
          { text: cv.email, link: 'mailto:' + cv.email },
          ...(cv.phone
            ? [{ text: '   ·   ' + cv.phone, link: 'tel:' + cv.phone.replaceAll(' ', '') }]
            : []),
          { text: '    Online CV', link: website, color: teal },
          { text: '    Projects', link: website + 'projects/', color: teal },
          { text: '    LinkedIn', link: cv.profiles.linkedIn, color: teal },
          { text: '    GitHub', link: cv.profiles.github, color: teal },
        ],
      },
      { text: [cv.location, cv.workAuthorization].filter(Boolean).join('   ·   '), color: muted },
      section('Professional Summary'),
      { text: cv.summary ?? '' },
      section('Technical Skills'),
      { text: cv.specialization.join(' · '), bold: true },
      {
        text: cv.skills
          .map((skill) => skill.name)
          .filter((name) => !cv.specialization.includes(name))
          .join(' · '),
      },
      section('Professional Experience'),
      ...roles(0, 2),
      section('AI Engineering & Automation'),
      { text: 'Current work at ' + cv.ai.employer, color: muted },
      ...cv.ai.projects.map((project): Content => ({
        unbreakable: true,
        margin: [0, 6, 0, 0],
        stack: [
          { text: [{ text: project.name, bold: true }, '   ·   ' + project.maturity] },
          { text: project.description, color: muted },
          { text: project.skills.join(' · '), fontSize: 9.5, color: teal },
        ],
      })),
      {
        text: 'Professional Experience (continued)',
        pageBreak: 'before',
        fontSize: 13,
        bold: true,
        color: teal,
      },
      ...roles(2),
      section('Education'),
      ...(cv.educations ?? []).map((education): Content => ({
        stack: [
          { text: education.degree, bold: true },
          {
            text:
              education.institutionName +
              '   ·   ' +
              formatPeriod(education.startDate, education.endDate),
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

export const GET: APIRoute = async ({ site }) => {
  const website = new URL(import.meta.env.BASE_URL.replace(/\/?$/, '/'), site).href;
  const buffer = await pdfMake.createPdf(documentDefinition(website)).getBuffer();
  if (buffer.length > 2_500_000) throw new Error('Resume PDF exceeds 2.5 MB');
  return new Response(new Uint8Array(buffer), { headers: { 'Content-Type': 'application/pdf' } });
};
