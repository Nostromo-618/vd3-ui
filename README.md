# vd3-ui

Personal portfolio copy of the VD3 UI Vue 3 design system and its documentation site. This repository is the component library plus the docs. It does not include charts or flowchart.

## Try it

```sh
git clone https://github.com/nostromo-618/vd3-ui.git
cd vd3-ui
pnpm install
pnpm --filter @vanduo-oss/vd3 build
pnpm dev
```

`pnpm dev` serves the docs site. Component imports inside this workspace stay `@vanduo-oss/vd3`. Do not install that name from the npm registry for this copy; clone this repository instead.

## GitHub Pages

Pages is not enabled. When this repository is public, a project site would use base path `/vd3-ui/`. Local development stays on `/`.
