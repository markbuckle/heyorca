# heyorca

A portfolio prototype: a concept redesign of the HeyOrca marketing landing page and its
social media dashboard, starting with the Calendar page.

> **Concept redesign by Mark Buckle. Not affiliated with or endorsed by HeyOrca.**

## Stack

| Area          | Choice                                                                    |
| ------------- | ------------------------------------------------------------------------- |
| Monorepo      | pnpm workspaces + Turborepo                                               |
| Web app       | Next.js (App Router), React 19, TypeScript strict, static export          |
| Styling       | vanilla-extract (zero-runtime CSS-in-TS), Radix primitives                |
| Design tokens | TypeScript source → Style Dictionary (CSS variables + JSON)               |
| Components    | `@heyorca/ui`, documented in Storybook with the a11y addon                |
| Testing       | Vitest + Testing Library, Playwright + axe, Lighthouse CI                 |
| Quality       | ESLint (typescript-eslint, react, react-hooks, jsx-a11y strict), Prettier |
| Hosting       | Cloudflare Pages (static)                                                 |

## Getting started

Requires Node 22+ and pnpm 11 (`corepack enable`).

```sh
pnpm install
pnpm dev          # web app on http://localhost:3000
pnpm storybook    # component library on http://localhost:6006
```

## Scripts

| Script              | What it does                                                           |
| ------------------- | ---------------------------------------------------------------------- |
| `pnpm dev`          | Run the web app in development                                         |
| `pnpm build`        | Build tokens, ui and the static export (`apps/web/out`)                |
| `pnpm lint`         | ESLint in every package                                                |
| `pnpm typecheck`    | `tsc --noEmit` in every package                                        |
| `pnpm test`         | Unit tests (Vitest)                                                    |
| `pnpm test:e2e`     | Playwright smoke tests in light and dark, failing on any axe violation |
| `pnpm storybook`    | Storybook for `@heyorca/ui`                                            |
| `pnpm tokens:build` | Generate CSS variables and JSON from the token source                  |
| `pnpm format`       | Prettier                                                               |

Lighthouse CI: `pnpm --filter @heyorca/web lhci` after a build.

## Folder map

```
apps/
  web/                 Next.js app: landing (/) and dashboard (/app/calendar)
packages/
  tokens/              Design tokens: source of truth for both themes
  ui/                  Component library + Storybook
  config-typescript/   Shared strict tsconfig bases
  config-eslint/       Shared ESLint flat config
contracts/             OpenAPI contract for the planned Laravel API
design-reference/      Wireframe exports used as the design reference
docs/adr/              Architecture decision records
.github/workflows/     CI
```

Planned, not created yet: `apps/api` (Laravel REST API) and `apps/mobile` (Expo app).

## Roadmap

1. Landing page and Calendar page, built from the wireframes
2. The other dashboard pages
3. Laravel REST API (`apps/api`), described by `contracts/openapi.yaml`
4. Optional Expo app (`apps/mobile`), reusing the token JSON export

## Architecture decisions

See [docs/adr](docs/adr).
