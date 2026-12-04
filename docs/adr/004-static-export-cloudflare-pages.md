# ADR 004: Static export for Cloudflare Pages

- Status: Accepted
- Date: 2026-12-04

## Context

The prototype is a portfolio piece. It needs to be fast, cheap to host and quick to deploy on
every push. Data will come from a separate Laravel API later, not from Next.js server code.

## Decision

Build the web app with `output: 'export'` and deploy the `apps/web/out` folder to Cloudflare Pages.
No server-only Next.js features: no API routes, no server actions, no middleware, no ISR, and no
image optimisation (`images.unoptimized`).

## Consequences

- Every route is plain HTML on a CDN, which helps the Lighthouse performance budget.
- Playwright and Lighthouse CI test the exact files that get deployed.
- Theme selection happens in a small inline script before first paint, because there is no
  server to read a cookie.
- Dynamic routes must be listed at build time (`generateStaticParams`) or handled client-side.
- If server features are needed later, the move is to `@opennextjs/cloudflare`; that would
  replace this ADR.
