# Project Structure

## 1. Overview

Dokumen ini menjelaskan struktur direktori, tanggung jawab folder, konvensi penamaan, dan pemisahan antara content, presentation, dan application logic pada portfolio website.

Project menggunakan:

- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui
- Motion
- MDX
- Lucide React

Arsitektur dibuat sederhana, modular, dan mudah dipelihara.

Prinsip utama:

- Separate content from presentation.
- Reuse components when there is a clear repeated pattern.
- Keep application logic close to its responsibility.
- Avoid unnecessary abstraction.
- Prefer server components by default.
- Use client components only when interactivity requires them.

---

## 2. Directory Structure

```text
portfolio/
├── public/
│   ├── images/
│   │   ├── profile/
│   │   ├── projects/
│   │   ├── experiences/
│   │   └── general/
│   ├── icons/
│   └── files/
│
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   ├── not-found.tsx
│   │   │
│   │   ├── journey/
│   │   │   └── page.tsx
│   │   │
│   │   ├── works/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/
│   │   │       └── page.tsx
│   │   │
│   │   ├── about/
│   │   │   └── page.tsx
│   │   │
│   │   └── contact/
│   │       └── page.tsx
│   │
│   ├── components/
│   │   ├── ui/
│   │   ├── layout/
│   │   ├── sections/
│   │   ├── cards/
│   │   ├── navigation/
│   │   └── shared/
│   │
│   ├── content/
│   │   ├── profile.ts
│   │   ├── projects.ts
│   │   ├── experiences.ts
│   │   ├── tracks.ts
│   │   ├── skills.ts
│   │   └── case-studies/
│   │       ├── example-project.mdx
│   │       └── index.ts
│   │
│   ├── lib/
│   │   ├── utils.ts
│   │   ├── content.ts
│   │   └── constants.ts
│   │
│   ├── types/
│   │   ├── project.ts
│   │   ├── experience.ts
│   │   ├── track.ts
│   │   └── profile.ts
│   │
│   └── mdx-components.tsx
│
├── docs/
│   ├── readme.md
│   └── project-structure.md
│
├── components.json
├── next.config.mjs
├── package.json
├── pnpm-lock.yaml
├── postcss.config.mjs
├── tsconfig.json
├── eslint.config.mjs
└── README.md
```

This is the intended structure. Do not create every folder and file immediately if it is not needed yet.

---

## 3. Root Directory

### `public/`

Stores static assets that can be accessed directly by URL.

Subdirectories:

- `images/profile/`: profile photos and portraits.
- `images/projects/`: project screenshots and previews.
- `images/experiences/`: supporting experience documentation.
- `images/general/`: other visual assets.
- `icons/`: custom icons.
- `files/`: downloadable public documents.

Do not store source code or confidential company documents in this directory.

### `docs/`

Contains project documentation, development decisions, and implementation guidelines.

Documentation filenames must use lowercase kebab-case.

---

## 4. Application Layer: `src/app/`

Uses Next.js App Router.

### `layout.tsx`

Root layout responsible for:

- HTML document structure.
- Global fonts.
- Global styles.
- Metadata defaults.
- Shared application shell where appropriate.

### `page.tsx`

Homepage route.

### `journey/page.tsx`

Professional journey and timeline.

### `works/page.tsx`

Project listing and category presentation.

### `works/[slug]/page.tsx`

Dynamic project detail route.

The page should resolve project content using its slug.

### `about/page.tsx`

Professional introduction and background.

### `contact/page.tsx`

Contact information and professional links.

### `not-found.tsx`

Custom not-found page.

Route files should primarily compose components and retrieve the data required by the page. Avoid placing large amounts of reusable UI directly inside route files.

---

## 5. Components Layer: `src/components/`

### `ui/`

Base UI primitives, primarily generated and maintained through shadcn/ui.

Examples:

- Button
- Card
- Badge
- Separator
- Sheet
- Dialog

Customize components when required by the portfolio design system.

### `layout/`

Shared page-level layout components.

Examples:

- SiteHeader
- SiteFooter
- MainContainer
- PageContainer
- SectionContainer

### `navigation/`

Navigation-specific components.

Examples:

- MainNavigation
- MobileNavigation
- NavigationLink

### `sections/`

Major page sections.

Examples:

- HeroSection
- IntroductionSection
- JourneyPreviewSection
- SelectedWorksSection
- FeaturedCaseStudySection
- ContactCTASection

Keep sections focused on their respective content and presentation.

### `cards/`

Reusable content cards.

Examples:

- ProjectCard
- ExperienceCard
- TrackCard
- CaseStudyCard

Cards should receive data through typed props instead of containing hardcoded project content.

### `shared/`

Small shared components that do not clearly belong to another category.

Avoid turning this directory into a collection of unrelated components.

---

## 6. Content Layer: `src/content/`

Stores editable portfolio content as TypeScript data and MDX documents.

The content layer must remain separate from the presentation layer.

### `profile.ts`

Contains:

- Name.
- Professional title.
- Short introduction.
- Long biography.
- Profile image.
- Email.
- Professional links.

### `projects.ts`

Contains project records.

Suggested fields:

- slug
- title
- description
- category
- role
- technologies
- cover
- featured
- published
- year
- caseStudyPath

Only include fields that have an actual purpose.

### `experiences.ts`

Contains professional experience records.

Suggested fields:

- organization
- position
- employmentType
- startDate
- endDate
- description
- responsibilities
- featured

Do not fabricate missing dates, responsibilities, or outcomes.

### `tracks.ts`

Contains learning and professional development tracks.

Examples:

- UI/UX Design
- Frontend Development
- Full-stack Development
- Business Process Analysis

Tracks should describe development and learning direction, not act as an arbitrary skill ranking.

### `skills.ts`

Contains technical and professional competencies.

Group skills by relevant category.

Do not use unsupported skill percentages.

### `case-studies/`

Contains detailed MDX documents.

Use MDX for content requiring a flexible editorial structure, images, code snippets, diagrams, and custom React components.

Each case study should have a corresponding project record when it is listed as a project.

---

## 7. Types Layer: `src/types/`

Contains shared TypeScript definitions.

Examples:

- `project.ts`
- `experience.ts`
- `track.ts`
- `profile.ts`

Types should describe the actual content model.

Avoid duplicating type definitions in multiple files.

Use literal unions for fields with a controlled set of values where appropriate.

---

## 8. Library Layer: `src/lib/`

Contains shared utilities and application-level helpers.

### `utils.ts`

General utilities, including the `cn()` helper used by shadcn/ui.

### `content.ts`

Content-related helpers, such as:

- Retrieving projects by slug.
- Filtering published projects.
- Selecting featured projects.
- Resolving case study content.

Only add functions when they are reused or improve clarity.

### `constants.ts`

Shared constants such as:

- Navigation items.
- Project categories.
- Site configuration values.

Do not place frequently changing portfolio content here. That belongs in `src/content/`.

---

## 9. MDX Configuration

`src/mdx-components.tsx` defines shared React components available inside MDX documents.

Examples:

- Custom heading styles.
- Responsive images.
- Callout blocks.
- Code blocks.
- Content containers.

`next.config.mjs` contains the MDX integration configuration.

Do not create a separate CMS or content database.

---

## 10. Data Flow

The intended data flow is:

```text
src/content/
      |
      v
src/types/
      |
      v
src/lib/
      |
      v
src/app/ and src/components/
      |
      v
Rendered Portfolio
```

Content files provide data.

Types define expected structures.

Library functions provide reusable retrieval and filtering logic.

Components render the data.

Pages compose the components into complete routes.

---

## 11. Naming Conventions

### Files and folders

Use lowercase kebab-case for ordinary filenames and directories.

Examples:

- `project-card.tsx`
- `main-navigation.tsx`
- `case-studies/`

Follow Next.js reserved file conventions where required, such as:

- `page.tsx`
- `layout.tsx`
- `not-found.tsx`

### React components

Use PascalCase.

Examples:

- `ProjectCard`
- `MainNavigation`
- `HeroSection`

### Variables and functions

Use camelCase.

Examples:

- `featuredProjects`
- `getProjectBySlug`
- `publishedExperiences`

### Types

Use PascalCase.

Examples:

- `Project`
- `Experience`
- `Track`

### Constants

Use uppercase snake case only for genuine application constants when it improves readability.

---

## 12. Component Design Rules

1. Prefer server components by default.
2. Add `"use client"` only when browser interaction or client-side state is required.
3. Avoid passing unnecessary props through multiple layers.
4. Keep content data outside visual components.
5. Avoid giant components that handle multiple unrelated responsibilities.
6. Reuse components when a real repeated pattern exists.
7. Do not create abstractions solely to reduce line count.
8. Keep responsive behavior close to the component it affects.

---

## 13. Content Management Rules

There is no external CMS.

All portfolio content is maintained through the repository.

To add a project:

1. Add the project data to `projects.ts`.
2. Add relevant assets to `public/images/projects/`.
3. Add a case study MDX file if detailed documentation is required.
4. Connect the case study path to the project record.
5. Ensure the project is published before displaying it publicly.

To add experience:

1. Add the experience record to `experiences.ts`.
2. Follow the existing TypeScript structure.
3. Verify all dates and responsibilities.

To update the professional journey:

1. Update the appropriate track or experience data.
2. Preserve chronological accuracy.
3. Do not duplicate information unnecessarily.

---

## 14. Architecture Constraints

Do not introduce these without a demonstrated need:

- External CMS.
- Database.
- Authentication system.
- Redux or other global state management.
- Zod.
- Separate backend application.
- Monorepo.
- Complex content abstraction.
- Unnecessary API layers.

The project is a portfolio website, not a generalized content management platform.

Keep the implementation proportionate to its purpose.

---

## 15. Final Principle

The structure should make three things easy:

1. Change portfolio content without rewriting UI components.
2. Improve visual design without modifying content records.
3. Add new projects and experiences without unnecessarily expanding the architecture.

Maintain simplicity, consistency, and readability throughout development.