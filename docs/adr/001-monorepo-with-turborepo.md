# ADR 001: Monorepo with pnpm workspaces and Turborepo

- Status: Accepted
- Date: 2026-12-04

## Context

The project has a web app now, and a Laravel API and possibly an Expo app later. They share
design tokens, components, configuration and an API contract. Keeping these in separate
repositories would mean publishing packages and keeping versions in step by hand.

## Decision

Use one repository with pnpm workspaces for package linking and Turborepo for task orchestration.
Shared packages (`tokens`, `ui`, `config-*`) are consumed with the `workspace:*` protocol.
Turborepo runs `tokens:build` before tasks that depend on tokens and caches every task's output.
Shared tool versions (TypeScript, ESLint) live in the pnpm catalog.

## Consequences

- One install, one lockfile, one CI pipeline. Changes across tokens, ui and web land in one PR.
- Turbo's cache keeps repeated `build`, `lint` and `test` runs fast locally and in CI.
- pnpm's strict dependency resolution means each package must declare what it imports.
- The PHP API will sit in the same repo but outside the JS toolchain. Turbo can still call
  its scripts through a thin `package.json` if needed.
