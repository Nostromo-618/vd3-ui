import { defineConfig, type Plugin } from "vite";
import vue from "@vitejs/plugin-vue";
import { readFileSync } from "node:fs";
import { fileURLToPath, URL } from "node:url";
import { devMarkdownPlugin } from "./scripts/shell/dev-markdown-plugin.mjs";

const readPkgVersion = (pkgPath: string): string =>
  JSON.parse(
    readFileSync(fileURLToPath(new URL(pkgPath, import.meta.url)), "utf8"),
  ).version as string;

const APP_VERSION = readPkgVersion("./package.json");
const VD3_VERSION = readPkgVersion("../vd3/package.json");

const docsAppVue = fileURLToPath(new URL("./src/App.vue", import.meta.url));
const vd3PkgDir = fileURLToPath(new URL("../vd3", import.meta.url));

// Local-only: same-origin proxy to the agentation-mcp server so the embedded
// Agentation toolbar on localhost dev/preview pages avoids CORS (the MCP
// server only allows origins listed in AGENTATION_CORS_ORIGINS).
const agentationProxy = {
  "/agentation": {
    target: "http://localhost:4747",
    changeOrigin: true,
    rewrite: (path: string) => path.replace(/^\/agentation/, ""),
    ws: true,
  },
};

/**
 * Vite's dep scanner (`extractImportPaths`) regex-lifts `import '…'` lines
 * out of `<script lang="ts">`, including ones that only live inside
 * template-literal guide snippets. Relative `.vue` paths then hit
 * `htmlTypesRE`, fail next to the guide SFC, and abort the scan with
 * UNRESOLVED_IMPORT. During `options.scan` only, map the known
 * `./App.vue` snippet false-positive to the real app shell.
 */
function stubSnippetAppVueDuringDepScan(): Plugin {
  return {
    name: "vd3-docs:stub-snippet-app-vue-during-dep-scan",
    enforce: "pre",
    resolveId(id, _importer, options) {
      if (!options?.scan) return;
      if (id === "./App.vue") return docsAppVue;
    },
  };
}

export default defineConfig({
  // Base path. Defaults to "/" for local dev, `pnpm run preview`, and
  // Playwright. GitHub Pages builds pass `VITE_BASE=/vd3-ui/`. vite-ssg feeds
  // this to the router history base via `import.meta.env.BASE_URL`.
  base: process.env.VITE_BASE ?? "/",
  plugins: [stubSnippetAppVueDuringDepScan(), devMarkdownPlugin(), vue()],
  define: {
    __APP_VERSION__: JSON.stringify(APP_VERSION),
    __VD3_VERSION__: JSON.stringify(VD3_VERSION),
  },
  resolve: {
    alias: [
      {
        find: "@",
        replacement: fileURLToPath(new URL("./src", import.meta.url)),
      },
    ],
    // One Vue/Pinia/@vanduo-oss/vd3 copy across the workspace.
    dedupe: ["vue", "pinia", "@vanduo-oss/vd3"],
  },
  optimizeDeps: {
    // Default crawl is `**/*.html`, which also picks up Playwright HTML
    // reports (and similar) under the project root. Pin the SPA entry.
    entries: ["index.html"],
    // Keep the workspace package out of the pre-bundle so local rebuilds are
    // picked up without a stale dep optimizer cache.
    // `@nuxtjs/color-mode` is snippet-only (CssVariables guide) — exclude so
    // extractImportPaths false positives do not abort the dep scan.
    exclude: ["@vanduo-oss/vd3", "@nuxtjs/color-mode"],
    include: ["fuse.js"],
  },
  server: {
    proxy: agentationProxy,
    fs: {
      // Allow serving workspace package builds from ../vd3.
      allow: [fileURLToPath(new URL(".", import.meta.url)), vd3PkgDir],
    },
  },
  preview: {
    proxy: agentationProxy,
  },
  ssr: {
    // SSG must transform the packages' .vue components (not require them as
    // CJS) during prerender.
    noExternal: ["@vanduo-oss/vd3", "vite-ssg"],
  },
  build: {
    target: "es2020",
    cssCodeSplit: true,
  },
});
