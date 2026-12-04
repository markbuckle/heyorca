# CLAUDE.md

Conventions for AI sessions working in this repo. Read the root README for the overview and the
reasoning behind the main decisions.

## What this is

A concept redesign of HeyOrca's landing page and dashboard, built as a portfolio prototype.
Always keep the disclaimer: "Concept redesign by Mark Buckle. Not affiliated with or endorsed by HeyOrca."

## Layout

- `apps/web`: Next.js App Router, static export. Landing at `/`, dashboard under `src/app/(dashboard)/`.
- `packages/ui`: shared components and design tokens. Ships TypeScript source (no build step).
  - `src/tokens/tokens.ts`: token values, the source of truth for both themes.
  - `src/tokens/theme.css.ts`: vanilla-extract global theme that emits the `--ho-*` CSS variables.
  - One folder per component: `X.tsx`, `X.css.ts`, `X.stories.tsx`, `X.test.tsx`.
- `eslint.config.js` and `tsconfig.base.json` at the root are shared by every package.
- `wireframes/`: local reference only, ignored by git and excluded from all tooling. Don't edit.
- `design-reference/`: wireframe exports used as the design reference.

## Styling rules

- Never hardcode colours, spacing, radius or font sizes. Import `vars` from `@heyorca/ui/tokens`
  in `.css.ts` files (inside `packages/ui`, import from `../tokens/theme.css`), or use `var(--ho-*)`
  in the rare plain-CSS case.
- New token? Add it to `packages/ui/src/tokens/tokens.ts` (both themes for colours). No build step.
- Styles live in vanilla-extract `.css.ts` files. No inline `style={}` for design values, no runtime CSS-in-JS.
- Theme is `data-theme="light" | "dark"` on `<html>`. Both themes must work for every change.
- Export new ui components from `packages/ui/src/index.ts`.

## Accessibility (non-negotiable)

- Target WCAG 2.2 AA. axe must report zero violations in both themes.
- Use semantic HTML and landmarks first. Use Radix primitives for interactive widgets (dialogs, menus, popovers, tabs).
- Every interactive element is keyboard reachable with a visible `:focus-visible` style.
- Text contrast ≥ 4.5:1 (3:1 for large text and UI boundaries) in both themes.
- Respect `prefers-reduced-motion`.
- Each new route gets a Playwright smoke test in `apps/web/e2e/` that runs axe in both themes.
- Each new component gets a story (checked by the Storybook a11y addon) and a unit test.

## Static export constraints

No API routes, server actions, middleware or runtime image optimisation.

## Tooling notes

- pnpm 11 blocks dependency build scripts. If an install reports an ignored build, add the package
  to `allowBuilds` in `pnpm-workspace.yaml` with a comment saying why. Don't disable the protection.
- TypeScript and ESLint versions come from the pnpm `catalog:` and are pinned for plugin compatibility.
- The web app builds with webpack (`--webpack`), not Turbopack. See the README's Decisions section.

## Before finishing any task

```sh
pnpm lint && pnpm typecheck && pnpm test
```

All must pass. For UI or route changes, also run `pnpm build && pnpm test:e2e`.
