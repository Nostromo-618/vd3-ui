import type { DocsConfig } from "./shell/types.ts";

export const docsConfig: DocsConfig = {
  site: {
    name: "VD3 UI",
    taglineTitle: "VD3 UI — Fibonacci-Tuned Vue 3 Design System",
    titleSuffix: "VD3 UI",
    legacyRootTitles: ["VD3 UI Docs", "vd3 Docs"],
    defaultDescription:
      "VD3 UI is a Fibonacci-tuned Vue 3 design system: first-class components and composables on a golden-ratio scale with a single, consistent token set.",
    subpageDescriptionTemplate:
      "{title} in VD3 UI — the Fibonacci-tuned Vue 3 design system with first-class components and a single consistent token set.",
    baseUrl: "https://nostromo-618.github.io/vd3-ui",
  },
  brand: {
    wordmark: {
      lead: "VD3",
      accent: "UI",
      accessibleName: "VD3 UI",
    },
  },
  dock: {
    storageKey: "vd3-docs-site-dock",
    links: [
      { id: "home", label: "Home", icon: "house", to: "/" },
      {
        id: "docs",
        label: "Documentation",
        narrowLabel: "Docs",
        icon: "book-open-text",
        to: "/docs-landing",
      },
      {
        id: "guides",
        label: "Guides",
        narrowLabel: "Guides",
        icon: "compass",
        to: "/guides",
      },
    ],
  },
  sidebar: {
    modes: [
      {
        id: "components",
        label: "Components",
        icon: "ph-cube",
        excludeCategoryIds: ["guides"],
      },
      {
        id: "guides",
        label: "Guides",
        icon: "ph-compass",
        includeCategoryIds: ["guides"],
        routePrefixes: ["/guides/"],
      },
    ],
  },
  theme: {
    defaultPrimaryLight: "black",
    defaultPrimaryDark: "cyan",
    defaultFont: "nunito",
    neutralLight: "stone",
    neutralDark: "charcoal",
    legacySharedPrimary: "blue",
  },
  search: {
    routeOverrides: {
      "/changelog": {
        headings: ["Package release history"],
        bodyText: "Package release history for vd3-ui 2.0.0.",
      },
    },
  },
};
