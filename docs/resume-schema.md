# Public resume JSON contract

Astro emits `dist/resume.json` during the static build. With the GitHub Pages base path, it is served at `/react-cv/resume.json`. Consumers can fetch it as JSON or read the built file directly. Its source is `src/data/cv-en.ts` and the experience records it imports.

## Version and provenance

- `schemaVersion` is the integer `1`. Consumers should check it before parsing. Optional additions can keep the same version. Changes that remove, rename or reinterpret a field require a new version.
- `sourceCommitSha` is an optional 40-character lowercase Git commit SHA. The generator uses a valid `GITHUB_SHA` first and otherwise tries local Git HEAD. It omits the field if neither is available. Local builds can include working-tree edits beyond that commit.

## Root object

| Field                                               | Type            | Meaning                                                                                       |
| --------------------------------------------------- | --------------- | --------------------------------------------------------------------------------------------- |
| `id`, `name`, `title`, `workAuthorization`, `email` | string          | Existing CV ID, public name, headline, work authorization and email                           |
| `summary`, `description`, `location`, `phone`       | optional string | Public summary, profile details in Markdown, location and phone                               |
| `profiles`                                          | object          | Public URLs in `linkedIn` and `github`                                                        |
| `specialization`                                    | string[]        | Professional focus areas                                                                      |
| `skills`                                            | object[]        | Public skill catalogue. Each entry has `id` and `name`.                                       |
| `experiences`                                       | object[]        | Employment records, in CV order                                                               |
| `projects`                                          | object[]        | Independent portfolio projects, in CV order                                                   |
| `aiProjectIds`                                      | string[]        | References to existing project IDs across employment and portfolio projects                   |
| `education`                                         | object[]        | Education records, in CV order                                                                |
| `languages`                                         | object[]        | Each has `name` and `proficiency`, one of `beginner`, `intermediate`, `advanced` or `native`. |

## Records

- **Experience.** Required fields are `id`, `jobTitle`, `companyName`, `startDate`, `endDate`, `description`, `keyFeatures`, `skills` and `projects`. Optional fields are `companyNameLocal`, `companyDescription`, `location`, `link` and `careerNote`. The description contains the public role summary. Both `keyFeatures` and `skills` contain strings.
- **Project.** Required fields are `id`, `name`, `description` and `skills` (strings). Optional fields are `role`, `startDate`, `endDate` and `maturity`. Maturity is one of `Production`, `Prototype` or `In development`. Portfolio projects can also have `achievements` (strings), `impact` and `caseStudy` with `problem` and `outcome`.
- **Education.** Required fields are `id`, `institutionName`, `degree` and `startDate`. Optional fields are `endDate`, `description`, `location` and `link`.

Experience and project IDs are preserved verbatim. Each project is included in its original collection. `aiProjectIds` points to those records so a consumer can join them without a second copy of the projects.

Dates are ISO 8601 calendar dates (`YYYY-MM-DD`) derived in UTC. An experience with `endDate: null` is ongoing. Absent project or education dates are omitted and carry no status. Dates follow the source, including the precision it stores. Lists are always arrays and can be empty. Optional fields are omitted when absent.

Markdown is preserved as source text in the profile description, role and project descriptions, key features, achievements and project impact. Treat Markdown as untrusted text when consuming it and sanitize any rendered HTML.

The route explicitly selects public fields. It excludes date of birth, internal skill levels and tenure estimates, unpublished role descriptions and any model fields added later until they are explicitly included.

## Validation

`npm run check` builds the file and checks the public projection, source dates, ongoing employment, stable IDs, AI references and commit metadata alongside the existing website and PDF checks.
