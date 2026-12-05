# CLAUDE.md

Guidance for AI sessions in this repo. Read this first, then README.md.

## Context

Portfolio prototype for Mark Buckle's application to HeyOrca's **Senior UX Developer** role (deadline Dec 18, 2026).

It is a **concept redesign**: an enhanced version of HeyOrca's existing brand, not a new brand.
Every page must keep the footer line exactly: `Concept redesign by Mark Buckle. Not affiliated with or endorsed by HeyOrca.`
Never use HeyOrca's real logos, customer logos or customer data. Use fictional or placeholder content only.

## Maintaining this file

- **Ask Mark before changing CLAUDE.md**, every time. Show the exact lines you want to add, change or remove, and wait for a yes.
- If a task produces a decision that will likely apply to similar styles or components later (a new token or glow recipe, a component pattern, an accessibility approach, a tooling rule), ask Mark: "Should I add this to CLAUDE.md?" Propose the wording. Don't add it on your own.
- Keep it short. Prefer updating an existing rule over adding a new one, and point to code instead of copying it.

## How we work

- **One step at a time.** Build only what the current task asks for. Don't start the next page, the API or mobile early.
- **Plan first.** For anything bigger than a small fix, show a short plan (files, components, decisions) and wait for approval.
- **Design is the source of truth.** Designs are made on the Claude design canvas and exported to `design-reference/`
  (read its `README.md` for the `.dc.html` format). Match them. If something is ambiguous or you think it should change,
  **ask or list it**. Don't silently redesign.
- **No extras.** No new dependencies, packages, config files, features or copy without a reason stated in the plan.
  Keep the scaffold minimal. Ideas go in your summary as TODOs.
- Work on a feature branch, but **don't commit**. Leave changes uncommitted for Mark to review, and end each task
  with a suggested commit message. Never push or force-push unless asked.

## Repo map

```
apps/web/               Next.js App Router, static export (output: 'export'), webpack
  src/app/page.tsx                    landing  → /
  src/app/(dashboard)/app/calendar/   dashboard → /app/calendar  ((dashboard) is a route group)
  src/lib/theme-script.ts             pre-paint theme script + setTheme()
  e2e/                                Playwright + axe (both themes)
packages/ui/            @heyorca/ui: components + design tokens
  src/tokens/tokens.ts                token values (source of truth, both themes)
  src/tokens/theme.css.ts             vanilla-extract theme → CSS vars (--ho-*), exports `vars`
  src/<Component>/                    X.tsx, X.css.ts, X.stories.tsx, X.test.tsx
design-reference/       exported wireframes (reference only, never import)
wireframes/             old local files, git-ignored, only read when asked
```

Imports: components from `@heyorca/ui`, tokens from `@heyorca/ui/tokens`, global theme CSS from `@heyorca/ui/theme.css`.
Stateful components in `@heyorca/ui` start with `'use client'`, because the app imports the package from Server Components.

## Styling rules

- Styles live in vanilla-extract `.css.ts` files. No inline `style={}` for design values, no runtime CSS-in-JS, no Tailwind.
- **Never hardcode** colours, gradients, shadows, spacing, radii, font sizes or layout widths. Use `vars` from `@heyorca/ui/tokens`.
  Layout widths go in the `size` tokens, not literal px.
  New value → add it to `tokens.ts` (light AND dark for colours) and use it via `vars`.
- Theme = `data-theme="light" | "dark"` on `<html>`, set before paint by `theme-script.ts`, switched with `setTheme()`.
  Every change must work in both themes.
- Current Fonts: Bricolage Grotesque (display, `vars.fontFamily.display`), Inter (body). These may change or new ones may be added.

### Look and feel (may vary slightly as we progress)

- Light: page `#FAFAF9`, ink `#0B0D10`, brand pink `#D61F69` (white text OK). Dark: page `#0B0D10`, surfaces `#1C1C1B`, pink `#FF5CA8`.
- Primary buttons: light uses a subtle gradient `#FF7AB8 → #F24D9C`; dark uses solid `#FF5CA8`. Both use **ink text**,
  because white on bright pink fails contrast.
- "Glow" surfaces (cards, buttons, segmented controls): 1px transparent border with layered `padding-box` fill and
  `border-box` gradient (light: ink to pink; dark: white to pink), plus soft shadows. Build these as reusable token
  recipes, never one-off CSS.
- Page background: soft radial gradients only (light: pink top-right and bottom-left, lavender top-left).
  **Top bar, sidebar and footer are solid**, so the glow stays in the background.
- Theme toggle = two orca icons: pink-and-white for light, black-and-white for dark. Not sun/moon.

## Accessibility (non-negotiable)

- Target WCAG 2.2 AA. axe must report zero violations in both themes.
- Use semantic HTML and landmarks first. Use Radix primitives for interactive widgets (dialogs, menus, popovers, tabs).
- Every interactive element is keyboard reachable with a visible `:focus-visible` style.
- Text contrast ≥ 4.5:1 (3:1 for large text and UI boundaries) in both themes.
- Respect `prefers-reduced-motion`.
- A scroll container that holds visually hidden text needs `position: relative`, or the hidden text can widen the page.
- Each new route gets a Playwright smoke test in `apps/web/e2e/` that runs axe in both themes.
- Each new component gets a story (checked by the Storybook a11y addon) and a unit test.

## Static export constraints

Mock data lives in typed fixtures (`apps/web/src/fixtures`) shaped like future REST responses, so it can later be swapped for the Laravel API.

## Tooling notes

- pnpm 11 blocks dependency build scripts. If an install reports an ignored build, add the package
  to `allowBuilds` in `pnpm-workspace.yaml` with a comment saying why. Don't disable the protection.
- TypeScript and ESLint versions come from the pnpm `catalog:` and are pinned for plugin compatibility.
- The web app builds with webpack (`--webpack`), not Turbopack. See the README's Decisions section.

## Definition of done (every task)

```sh
pnpm lint && pnpm typecheck && pnpm test
```

All must pass. For UI or route changes, also run `pnpm build && pnpm test:e2e`.

New components need a story (a11y addon clean in both themes) and a unit test. New routes need an e2e + axe test in both themes.
Finish with a short summary: what changed, decisions made, anything that differs from the design, and TODOs.
If the task completes a roadmap item, tick its checkbox in `README.md` and update that milestone's status and progress bar
(10 blocks, filled in proportion to the items ticked). Status is plain text: Done, In progress, Not started or Optional.
No emoji or icon characters in docs, commit messages or UI copy.

## Icons & Logos

Custom Logos being designed in Figma (roadmap milestone 3). Until it lands, use simple inline stroke SVGs
(`aria-hidden="true"`, `currentColor`) collected in one icons module, so they're easy to swap for the Figma set later.
Ask me (Mark) before you adjust any Logos.

Icons are to be determined.
