# HeOrca, reimagined

A concept redesign of HeyOrca's marketing site and social media dashboard, built by Mark Buckle as a portfolio prototype for the Senior UX Developer role.

> **Concept redesign by Mark Buckle. Not affiliated with or endorsed by HeyOrca. All content, accounts and posts shown are fictional.**

## Summary

Rather than inventing a new brand, this project enhances HeyOrca's existing look: a modernized, more accessible version of their pink, a refined neutral palette, and light and dark themes with soft gradient "glow" surfaces. It's built the way I'd work on the team: design first, then a small, well-tested component library, with accessibility and performance treated as requirements rather than polish.

|                | Light                                  | Dark                |
| -------------- | -------------------------------------- | ------------------- |
| Page           | `#FAFAF9`                              | `#0B0D10`           |
| Surface        | `#FFFFFF`                              | `#1C1C1B`           |
| Ink            | `#0B0D10`                              | `#FAFAF9`           |
| Brand pink     | `#D61F69`                              | `#FF5CA8`           |
| Primary button | `#FF7AB8 → #F24D9C` gradient, ink text | `#FF5CA8`, ink text |

Highlights:

- **Orca theme toggle:** a pink-and-white orca for light, a black-and-white orca for dark, instead of sun and moon.
- **Glow surfaces:** gradient borders and soft shadows on cards and buttons, defined as reusable tokens.
- **Accessible by default:** WCAG 2.2 AA in both themes, and post status shown by icon and text, not colour alone.

## Stack

| Area       | Choice                                                                           |
| ---------- | -------------------------------------------------------------------------------- |
| Monorepo   | pnpm workspaces                                                                  |
| Web app    | Next.js (App Router), React 19, TypeScript (strict), static export               |
| Styling    | vanilla-extract (zero-runtime CSS-in-TS), design tokens as CSS, Radix primitives |
| Components | `@heyorca/ui`, Radix primitives, Storybook + a11y addon                          |
| Testing    | Vitest + Testing Library (ui), Playwright + axe-core (both themes)               |
| Quality    | ESLint (typescript-eslint, react, react-hooks, jsx-a11y strict), Prettier        |
| Tooling    | pnpm workspaces · ESLint (jsx-a11y strict) · Prettier · GitHub Actions           |
| Planned    | Laravel REST API · React Native (Expo) client-approval app                       |
| Hosting    | Cloudflare Pages (static)                                                        |

## Getting started

Requires Node 22+ and pnpm 11 (`corepack enable`).

```sh
pnpm install
pnpm start        # web app on http://localhost:3000
pnpm storybook    # component library on http://localhost:6006
```

## Scripts

| Script           | What it does                                                           |
| ---------------- | ---------------------------------------------------------------------- |
| `pnpm start`     | Run the web app in development                                         |
| `pnpm build`     | Build the static export (`apps/web/out`)                               |
| `pnpm lint`      | ESLint, then Prettier check                                            |
| `pnpm format`    | Prettier write                                                         |
| `pnpm typecheck` | `tsc` in every package                                                 |
| `pnpm test`      | Unit tests (Vitest, in `packages/ui`)                                  |
| `pnpm test:e2e`  | Playwright smoke tests in light and dark, failing on any axe violation |
| `pnpm storybook` | Storybook for `@heyorca/ui`                                            |

## Project Structure

```
apps/
  web/                 Next.js app: landing (/) and dashboard (/app/calendar)
packages/
  ui/                  Component library + Storybook
    src/tokens/        Design tokens: source of truth for both themes
design-reference/      Wireframe exports used as the design reference
eslint.config.js       Single ESLint config for the repo
tsconfig.base.json     Strict TypeScript base, extended by each package
```

Planned, not created yet: `apps/api` (Laravel REST API) and `apps/mobile` (Expo app).

## Decisions

- **Monorepo with two workspaces.** `apps/web` and `packages/ui` share components and tokens
  through `workspace:*`. `ui` ships TypeScript source; Next, Storybook and Vitest compile it, so
  there is no package build step.
- **vanilla-extract for styling.** Styles compile to static CSS at build time: no style runtime,
  works with Server Components, and token references are type-checked.
- **Tokens live in `ui` as TypeScript and CSS variables.** `packages/ui/src/tokens/tokens.ts` holds
  the values; a vanilla-extract global theme turns them into `--ho-*` custom properties, switched by
  `data-theme` on `<html>`. Import `vars` from `@heyorca/ui/tokens`.
- **Static export for Cloudflare Pages.** `output: 'export'`, no server-only features. The theme is
  picked by a tiny inline script before first paint, since there is no server to read a cookie.
- **webpack instead of Turbopack.** vanilla-extract's Turbopack plugin needs SWC's native binary,
  which refuses to load on Windows machines where the drive root lets other users replace files.
  webpack works everywhere, so `dev` and `build` use `--webpack`.
- **Pinned TypeScript and ESLint.** The pnpm `catalog:` pins TypeScript 6.0 (typescript-eslint
  supports < 6.1) and ESLint 9 (eslint-plugin-react and jsx-a11y don't support 10 yet).

## Roadmap

## Roadmap

Built one step at a time, with each page designed and approved before it's coded.

| #   | Milestone                               | Status      | Progress         |
| --- | --------------------------------------- | ----------- | ---------------- |
| 1   | Scaffold                                | Done        | `██████████` 5/5 |
| 2   | Landing page + Calendar (design → code) | In progress | `██████░░░░` 3/5 |
| 3   | Custom icon set (Figma)                 | Not started | `░░░░░░░░░░` 0/4 |
| 4   | Remaining dashboard pages               | Not started | `░░░░░░░░░░` 0/9 |
| 5   | Laravel REST API                        | Not started | `░░░░░░░░░░` 0/4 |
| 6   | Expo client-approval app                | Optional    | `░░░░░░░░░░` 0/3 |
| 7   | Ship: deploy, case study, Loom          | Not started | `░░░░░░░░░░` 0/4 |

### 1. Scaffold

Status: Done

- [x] pnpm workspace: `apps/web` + `packages/ui`
- [x] Design tokens (light + dark) as typed `vars` and CSS variables
- [x] Pre-paint theme script + `setTheme()`
- [x] Button with story and unit tests
- [x] CI: lint, typecheck, unit tests, build, Playwright + axe in both themes

### 2. Landing page + Calendar

Status: In progress

- [x] Calendar page designed (light + dark, glow surfaces, orca theme toggle)
- [x] Landing page designed (header, hero, footer)
- [x] Tokens and glow recipes extracted from the designs, with a contrast test
- [ ] Components built in `@heyorca/ui` with stories and tests
- [ ] Pages built at `/` and `/app/calendar`, with e2e + axe and keyboard tests in both themes

### 3. Custom icon set (Figma)

Status: Not started

- [ ] Icon set designed in Figma: navigation, toolbar, post status and social networks, on one grid and stroke weight
- [ ] Exported as optimised SVGs
- [ ] `Icon` component in `@heyorca/ui` with a story showing every icon
- [ ] Placeholder icons replaced on the landing page and Calendar

### 4. Remaining dashboard pages

Status: Not started

- [ ] Create Post window
- [ ] Home
- [ ] Inspo
- [ ] Notes
- [ ] Library
- [ ] Reports
- [ ] Listening
- [ ] Inbox
- [ ] Settings

### 5. Laravel REST API

Status: Not started

- [ ] API contract (OpenAPI) for posts, approvals and share links
- [ ] Laravel app with SQLite and seed data
- [ ] Web app switched from fixtures to the API
- [ ] Client approval via share link, no login

### 6. Expo client-approval app

Status: Optional

- [ ] Expo app using the shared tokens
- [ ] Approve / request changes on a post
- [ ] Reads from the same API

### 7. Ship

Status: Not started

- [ ] Deployed to Cloudflare Pages
- [ ] Lighthouse run on every route, scores recorded here
- [ ] Case study: before/after, decisions, accessibility results
- [ ] One-minute Loom for the application

_Update the checkboxes and the progress column together when a milestone moves._

## Accessibility and quality

- WCAG 2.2 AA: axe reports zero violations on every route in both themes (enforced in CI).
- Full keyboard support with visible focus, and `prefers-reduced-motion` respected.
- Every component has a Storybook story and a unit test. Lighthouse is run manually and reported per milestone.
