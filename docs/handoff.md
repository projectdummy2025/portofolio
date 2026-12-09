# Handoff: Implement Journey Page (`/journey`)

## 1. Context & Stack
- Next.js 16 (App Router at `app/`, NOT `src/app/`), React 19, TypeScript.
- Tailwind CSS v4, shadcn UI (Base UI), `@phosphor-icons/react`.
- Shared layout (`Navbar`, `Footer`) is already active in `app/layout.tsx`.
- Existing timeline preview: `components/sections/journey-preview.tsx`.

## 2. Single Objective
Create route `app/journey/page.tsx` displaying the chronological professional journey.

## 3. Verified Data Source
Derived from `docs/information-architecture.md` (Section 5). Do NOT invent dates, companies, metrics, or extra details.
Use these 7 chronological steps:
1. Electronics education
2. Product development and sewing experience
3. UI/UX learning and practice
4. Frontend development
5. Full-stack development
6. Full-stack internship
7. Manufacturing and MRP implementation support internship

## 4. Implementation Requirements
1. File location: `app/journey/page.tsx` (Server Component by default).
2. Metadata: export `metadata = { title: "Journey | Portfolio", description: "..." }`.
3. Content structure:
   - Page header: Eyebrow ("Professional Journey"), title, and brief description.
   - Chronological timeline / narrative cards for the 7 verified steps.
   - Next step CTA (links to `/works` and `/contact`).
4. Styling: Use design tokens (`bg-background`, `text-foreground`, `border-border`, `bg-muted/40`). Follow the visual direction of `components/sections/journey-preview.tsx`.

## 5. Strict Constraints
- DO NOT touch or create `/works`, `/about`, or `/contact`.
- DO NOT add new npm dependencies.
- DO NOT invent unverified personal data.
- Keep it simple, clean, and token-efficient.

## 6. Verification
Run `npm run build` or `pnpm build` to verify clean TypeScript compilation and static page generation.

## 7. Status: Done (2026-12-09)

### What was built
- `app/journey/page.tsx` (new, Server Component): page header (eyebrow
  "Professional Journey", `h1`, short description), the 7 verified steps as
  numbered narrative cards (`01`-`07`), and a "Next Step" CTA linking to
  `/works` and `/contact`.
- `components/sections/journey-preview.tsx` (one-line change):
  `const journeySteps` -> `export const journeySteps` so the page reuses the
  same verified list instead of duplicating the 7 strings. Homepage behavior is
  unchanged.
- No other routes touched, no new npm dependencies.

### Decisions worth knowing
- `metadata.title` uses `{ absolute: "Journey | Portfolio" }` because
  `app/layout.tsx` defines `title.template: "%s | Portfolio"`; a plain string
  would render as "Journey | Portfolio | Portfolio".
- The page header is inline markup with an `h1` instead of `SectionHeading`
  because `SectionHeading` hardcodes an `h2`, which would leave the page with
  no `h1`.
- No dates, companies, metrics, or per-step descriptions were added: each card
  carries only the verified step label plus its index.

### References used
- `docs/information-architecture.md` Section 5 (Journey Page) - the 7 steps.
- `components/sections/journey-preview.tsx` - visual direction and the step
  list itself.
- `components/sections/closing-cta.tsx`, `components/ui/button.tsx` - CTA and
  button variant patterns.
- `components/sections/section-heading.tsx` - header typography tokens (not
  reused directly, see decision above).
- `app/layout.tsx` - metadata template and layout wrapper.
- `node_modules/next/dist/docs/app/api-reference/file-conventions/page.md`,
  `.../getting-started/metadata-and-og-images.md`,
  `.../api-reference/functions/generate-metadata.md` - Next.js 16 page and
  metadata conventions (`title.absolute` bypasses parent template).

### Verification result
`npm run build` passes: TypeScript clean, `/journey` prerendered as static,
`<title>Journey | Portfolio</title>` correct, all 7 steps present, exactly one
`h1`.

### Not covered
- No automated tests (presentation-only change).
- `/works` and `/contact` do not exist yet, so the CTA links 404 until those
  routes are built (out of scope for this task).
