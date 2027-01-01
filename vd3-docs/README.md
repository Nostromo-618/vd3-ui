<p align="center">
  <img src="./public/brand/vd3-ui/vd3-ui-lockup-dark.svg" alt="VD3 UI" width="360">
</p>

# vd3-docs

[![license: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)

Documentation and live demos for the VD3 UI Vue 3 design system, deployed to [nostromo-618.github.io/vd3-ui](https://nostromo-618.github.io/vd3-ui/) via GitHub Pages.

This package lives inside the [`Nostromo-618/vd3-ui`](https://github.com/Nostromo-618/vd3-ui) workspace, consumes `../vd3` via `@vanduo-oss/vd3` (`workspace:*`), and owns `src/shell/` and `scripts/shell/` directly. It is `private` and is not published to npm.

## Requirements

Node 26 LTS (`.nvmrc` / `mise.toml`) and pnpm 10.28.2 via `corepack enable`.

## Scripts

Run from the repository root (or inside `vd3-docs/`):

```bash
pnpm run dev             # http://localhost:5173
pnpm run build           # vite-ssg to dist/ + sitemap + search index + .md corpus
pnpm test                # Vitest unit suite
pnpm run test:e2e        # Playwright, Chromium Desktop (local QA)
```

For a GitHub Pages subpath build:

```bash
VITE_BASE=/vd3-ui/ pnpm run build
```

After `nav.ts` or searchable page copy changes, run `pnpm run build` then `pnpm run search:refresh`. `pnpm run test:content` checks the committed search corpus.

## License

[MIT](./LICENSE) © Vanduo
