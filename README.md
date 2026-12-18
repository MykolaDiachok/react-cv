# Mykola Diachok | CV / Resume

This repository contains my personal **CV / resume website**.

Live site: https://mykoladiachok.github.io/react-cv/

## Tech stack

- **Astro** (static site generation)
- **React** (UI components + interactive parts)
- **TypeScript**
- **Tailwind CSS**
- **Vite** (bundler, via Astro)

## Getting started

### Install dependencies

Use Node.js 24 and npm. Astro generates the sitemap during the build.

```bash
npm ci
```

### Run locally (dev)

```bash
npm run dev
```

Astro will print the local URL in the terminal.

### Run the checks

Use Node.js 24 and run `npm run check` to lint, type-check, run tests with coverage,
build the site and verify navigation in the generated HTML. Open
`coverage/index.html` for the detailed test report.

GitHub Actions runs these checks on pull requests and pushes to branches other
than `gh-pages`. Only successful runs on `master` publish the site.

CI also extracts text from both generated PDFs with PyMuPDF and checks it against
the shared CV data. To run the same check locally, install `pymupdf==1.28.2`
with `python -m pip install pymupdf==1.28.2`, set `CV_VERIFY_PDF_TEXT=1`,
and run `npm run check`.

### Build

```bash
npm run build
```

The production build is generated into `dist/`.

Astro renders both `/react-cv/resume.pdf` and the legacy `/react-cv/mykola%20diachok.pdf`
from `src/data/cv-en.ts` at build time. Edit the CV data and experience files,
then run `npm run check` to rebuild and validate the downloads. Review
`dist/resume.pdf` for pagination after large changes. Keep generated PDFs out of `public/`.

### Preview production build

```bash
npm run preview
```

## Deploy (GitHub Pages)

Set the Pages source to **GitHub Actions**. Each push to `master` publishes
the tested `dist/` artifact at `/react-cv/`. To republish, run **CI** manually
from the Actions tab with `master` selected.

## Project structure (high level)

- `src/pages/index.astro`: the entry page (SEO-friendly wrapper + React hydration)
- `src/layouts/BaseLayout.astro`: global `<head>` meta tags, Open Graph, JSON-LD, Google Analytics
- `src/app.tsx`: main React app
- `src/components/`: UI blocks (header, experience, projects, etc.)
- `src/data/`: CV data (experience/projects/skills)
- `public/`: static assets (robots.txt, sitemap, images)

## License

This repository is meant to showcase my experience and resume.
