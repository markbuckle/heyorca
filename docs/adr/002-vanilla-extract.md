# ADR 002: vanilla-extract over runtime CSS-in-JS

- Status: Accepted
- Date: 2026-12-04

## Context

The web app is a static export with a Lighthouse performance budget of 90+. Components need typed
access to design tokens and must support light and dark themes. Runtime CSS-in-JS libraries
(styled-components, Emotion) inject styles in the browser, add JavaScript to every page and need
extra setup to work with React Server Components.

## Decision

Style everything with vanilla-extract. Styles are written in `.css.ts` files and compiled to
static CSS at build time. Variants use `@vanilla-extract/recipes`. Themes are CSS custom
properties switched by `data-theme` on `<html>`, so changing theme needs no re-render.

`@heyorca/ui` ships TypeScript source. The consuming bundler compiles it: the Next.js plugin in
the web app, the Vite plugin in Storybook and Vitest.

## Consequences

- No style runtime: zero extra JavaScript, works in Server Components, no flash of unstyled content.
- Token references are type-checked (`vars.color.brand`), so a typo fails the build.
- Styles must be static. Dynamic values go through CSS variables (`assignInlineVars`).
- Every tool that imports `.css.ts` needs the vanilla-extract plugin.
- The web app builds with webpack (`next build --webpack`) for now. The Turbopack integration
  needs SWC's native binary, which refuses to load on the dev machine because of a C:\ folder
  permission check. Revisit once that is fixed or on Linux/CI.
