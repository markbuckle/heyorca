# CLAUDE.md

Conventions for AI sessions working in this repo. Read the root README for the overview and
`docs/adr/` for why things are the way they are.

## What this is

A concept redesign of HeyOrca's landing page and dashboard, built as a portfolio prototype.
Always keep the disclaimer: "Concept redesign by Mark Buckle. Not affiliated with or endorsed by HeyOrca."

## Layout

- `apps/web`: Next.js App Router, static export. Landing at `/`, dashboard under `src/app/(dashboard)/`.
- `packages/tokens`: design tokens. `src/tokens.ts` is the source of truth.
- `packages/ui`: shared components. One folder per component: `X.tsx`, `X.css.ts`, `X.stories.tsx`, `X.test.tsx`.
- `wireframes/` and `wireframes.html`: local reference only, ignored by git and excluded from all tooling. Don't edit.
- `design-reference/`: wireframe exports used as the design reference.

## Styling rules

- Never hardcode colours, spacing, radius or font sizes. Use `vars` from `@heyorca/tokens/theme.css`
  in `.css.ts` files (or `var(--ho-*)` in the rare plain-CSS case).
- New token? Add it to `packages/tokens/src/tokens.ts` (both themes for colours), then `pnpm tokens:build`.
- Styles live in vanilla-extract `.css.ts` files. No inline `style={}` for design values, no runtime CSS-in-JS.
- Theme is `data-theme="light" | "dark"` on `<html>`. Both themes must work for every change.
- Export new ui components from `packages/ui/src/index.ts`.

## Accessibility (non-negotiable)

- Target WCAG 2.2 AA. Lighthouse accessibility must stay at 100; axe must report zero violations in both themes.
- Use semantic HTML and landmarks first. Use Radix primitives for interactive widgets (dialogs, menus, popovers, tabs).
- Every interactive element is keyboard reachable with a visible `:focus-visible` style.
- Text contrast ≥ 4.5:1 (3:1 for large text and UI boundaries) in both themes.
- Respect `prefers-reduced-motion`.
- Each new route gets a Playwright smoke test in `apps/web/e2e/` that runs axe in both themes.
- Each new component gets a story (checked by the Storybook a11y addon) and a unit test.

## Static export constraints

No API routes, server actions, middleware or runtime image optimisation. See ADR 004.

## Tooling notes

- pnpm 11 blocks dependency build scripts. If an install reports an ignored build, add the package
  to `allowBuilds` in `pnpm-workspace.yaml` with a comment saying why. Don't disable the protection.
- TypeScript and ESLint versions come from the pnpm `catalog:` and are pinned for plugin compatibility.
- The web app builds with webpack (`--webpack`). See ADR 002.

## Before finishing any task

```sh
pnpm lint && pnpm typecheck && pnpm test
```

All must pass. For UI or route changes, also run `pnpm build && pnpm test:e2e`.
