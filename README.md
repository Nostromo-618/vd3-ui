# VD3 UI

Personal pet & portfolio workspace for the **VD3 UI** Vue 3 design system (`vd3/`) and its static documentation site (`vd3-docs/`).

**Live docs:** [https://nostromo-618.github.io/vd3-ui/](https://nostromo-618.github.io/vd3-ui/)

## Structure

- `vd3/` — `@vanduo-oss/vd3` Vue 3 component library, composables, CSS, and Fibonacci design tokens (`private: true`, not published to npm).
- `vd3-docs/` — `vite-ssg` documentation site consuming `vd3/` via `workspace:*`, owning its docs shell (`src/shell/` and `scripts/shell/`) directly.

## Development

Requires Node 26 LTS and pnpm 10.28.2 (`corepack enable`).

```sh
git clone https://github.com/Nostromo-618/vd3-ui.git
cd vd3-ui
pnpm install
pnpm run build:lib
pnpm run dev
```

`pnpm run dev` serves the docs site at `http://localhost:5173/`. Component imports inside this workspace stay `@vanduo-oss/vd3` via `workspace:*`.

## Workspace Commands

```sh
pnpm run build:lib    # Build tokens, CSS, JS, and types for vd3/
pnpm run build:docs   # Prerender vd3-docs/ (set VITE_BASE=/vd3-ui/ for Pages)
pnpm run build        # Build library and docs
pnpm run typecheck    # Generate tokens and typecheck both packages
pnpm run lint         # ESLint across both packages
pnpm run test         # Vitest unit suites across both packages
pnpm run check        # Full local verification (build:lib + typecheck + lint + test)
```

## Deployment

Pushes to `main` run `.github/workflows/ci.yml`, which verifies both packages, builds `vd3-docs/` with `VITE_BASE=/vd3-ui/`, and deploys `vd3-docs/dist` to GitHub Pages.
