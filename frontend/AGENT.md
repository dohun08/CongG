# Frontend AGENT Convention

This document defines frontend-only coding conventions for this repository.

## Scope
- Applies only to files under `frontend/`.

## Architecture Convention
- Static/mock/fixed data must be defined in `src/constants/`.
- `src/pages/` should be used as composition layers that assemble containers.
- Feature UI and logic blocks should be implemented in `src/containers/`.
- Reusable presentational components belong in `src/components/`.

## Styling Convention
- Use design tokens and shared style resources from `src/styles/` first.
- Colors, typography, spacing, radius, and semantic variables should prefer values from:
  - `src/styles/tokens.css`
  - `src/styles/global.css`
  - `src/styles/theme.ts`
- Media queries must use shared breakpoints from `src/styles/media.ts` (`breakpoints`, `mq`) instead of hard-coded pixel values.
- Avoid introducing arbitrary hard-coded colors when an equivalent shared token/style exists.

## Company Page Specific Convention
- Keep company page static data in `src/constants/company.ts`.
- Keep `src/pages/company/index.tsx` focused on container composition and page-level state only.
- Keep search/result section details in `src/containers/company/*`.

## URL/State Convention
- For searchable list pages, sync user search intent to query params (for example `q`).
- Read initial state from query params on first render when applicable.

## General Quality Convention
- Follow existing file naming and import patterns already used in the frontend codebase.
- Prefer small, focused containers and avoid monolithic page files.
- Keep behavior and structure consistent with existing onboarding implementation style.
