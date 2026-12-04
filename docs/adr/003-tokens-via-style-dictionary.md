# ADR 003: Design tokens via Style Dictionary

- Status: Accepted
- Date: 2026-12-04

## Context

Colours, spacing, radius and type must stay identical across the web app, Storybook and a
possible React Native app. The web side consumes CSS variables; React Native cannot.

## Decision

Author tokens once, in typed TypeScript (`packages/tokens/src/tokens.ts`), with a light and a dark
colour set. From that source:

- Style Dictionary generates CSS custom properties per theme (`dist/css/light.css`, `dark.css`,
  `static.css`) and a JSON export (`dist/json/tokens.json`) for React Native.
- A vanilla-extract global theme contract (`theme.css.ts`) gives typed `vars` to `.css.ts` files.

Both outputs use the same variable names (`--ho-color-bg`, `--ho-space-4`, ...), so plain CSS and
vanilla-extract styles stay interchangeable.

## Consequences

- One edit to `tokens.ts` updates the web app, Storybook and the JSON export.
- Components never hardcode values; lint rules and review enforce this.
- `tokens:build` must run before anything that reads `dist/`. Turborepo handles the order.
- The JSON export holds resolved values, ready for a React Native theme object.
