# heyorca

A portfolio prototype: a concept redesign of the HeyOrca marketing landing page and its
social media dashboard, starting with the Calendar page.

> **Concept redesign by Mark Buckle. Not affiliated with or endorsed by HeyOrca.**

## Stack

| Area       | Choice                                                                    |
| ---------- | ------------------------------------------------------------------------- |
| Monorepo   | pnpm workspaces                                                           |
| Web app    | Next.js (App Router), React 19, TypeScript strict, static export          |
| Styling    | vanilla-extract (zero-runtime CSS-in-TS), Radix primitives                |
| Components | `@heyorca/ui` (incl. design tokens), documented in Storybook + a11y addon |
| Testing    | Vitest + Testing Library (ui), Playwright + axe (web)                     |
| Quality    | ESLint (typescript-eslint, react, react-hooks, jsx-a11y strict), Prettier |
| Hosting    | Cloudflare Pages (static)                                                 |

## Getting started

Requires Node 22+ and pnpm 11 (`corepack enable`).

```sh
pnpm install
pnpm dev          # web app on http://localhost:3000
pnpm storybook    # component library on http://localhost:6006
```

## Scripts

| Script           | What it does                                                           |
| ---------------- | ---------------------------------------------------------------------- |
| `pnpm dev`       | Run the web app in development                                         |
| `pnpm build`     | Build the static export (`apps/web/out`)                               |
| `pnpm lint`      | ESLint, then Prettier check                                            |
| `pnpm format`    | Prettier write                                                         |
| `pnpm typecheck` | `tsc` in every package                                                 |
| `pnpm test`      | Unit tests (Vitest, in `packages/ui`)                                  |
| `pnpm test:e2e`  | Playwright smoke tests in light and dark, failing on any axe violation |
| `pnpm storybook` | Storybook for `@heyorca/ui`                                            |

## Folder map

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

1. Landing page and Calendar page, built from the wireframes
2. The other dashboard pages
3. Laravel REST API (`apps/api`)
4. Optional Expo app (`apps/mobile`)
