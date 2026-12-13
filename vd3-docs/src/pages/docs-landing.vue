<script setup lang="ts">
import { ref } from "vue";
import { RouterLink } from "vue-router";
import { VdModal, VdIcon } from "@vanduo-oss/vd3";
import {
  VD3_COMPONENT_EXPORTS,
  VD3_COMPOSABLE_MODULES,
} from "@/constants/vd3Catalog";
import { nav } from "@/nav";

// Injected at build time from package.json (see vite.config.ts).
const docsVersion = __APP_VERSION__;
const vd3Version = __VD3_VERSION__;

const componentsTab = nav.tabs.find((t) => t.id === "components");
const guideCount =
  componentsTab?.categories.find((c) => c.id === "guides")?.sections.length ??
  0;
const componentReferenceCount =
  componentsTab?.categories
    .filter((c) => c.id !== "guides")
    .reduce((n, c) => n + c.sections.length, 0) ?? 0;

interface Highlight {
  icon: string;
  text: string;
}
interface MiniIcon {
  title: string;
  icon: string;
}
interface DocsCard {
  to: string;
  linkClass: string;
  cardClass: string;
  icon: string;
  title: string;
  desc: string;
  highlights: Highlight[];
  miniIcons: MiniIcon[];
  tags: string[];
  meta: { icon: string; text: string };
}

const cards: DocsCard[] = [
  {
    to: "/components/button",
    linkClass: "docs-landing-link-components",
    cardClass: "docs-card-components",
    icon: "ph-cube",
    title: "Components",
    desc: "Explore the building blocks of VD3 UI.",
    highlights: [
      { icon: "ph-check-circle", text: "Live demos with copy-paste snippets" },
      {
        icon: "ph-check-circle",
        text: "Props, tokens, and accessibility notes",
      },
    ],
    miniIcons: [
      { title: "Core", icon: "ph-palette" },
      { title: "Input", icon: "ph-cursor-click" },
      { title: "Effects", icon: "ph-sparkle" },
      { title: "Guides", icon: "ph-compass" },
    ],
    tags: ["Core", "Input", "Effects"],
    meta: {
      icon: "ph-files",
      text: `${componentReferenceCount} reference pages`,
    },
  },
  {
    to: "/guides/getting-started",
    linkClass: "docs-landing-link-guides",
    cardClass: "docs-card-guides",
    icon: "ph-compass",
    title: "Guides",
    desc: "Step-by-step tutorials to master the VD3 UI ecosystem.",
    highlights: [
      { icon: "ph-rocket-launch", text: "Quick start & zero-to-ship setup" },
      { icon: "ph-shield-check", text: "Security, lifecycle, and production" },
    ],
    miniIcons: [
      { title: "Setup", icon: "ph-package" },
      { title: "Theming", icon: "ph-paint-brush" },
      { title: "Integrations", icon: "ph-plugs-connected" },
    ],
    tags: ["Setup", "Theming", "Integrations"],
    meta: {
      icon: "ph-book-bookmark",
      text: `${guideCount} guided walkthroughs`,
    },
  },
  {
    to: "/changelog",
    linkClass: "docs-landing-link-changelog",
    cardClass: "docs-card-changelog",
    icon: "ph-clock-counter-clockwise",
    title: "Changelog",
    desc: "The vd3-ui 2.0.0 release notes.",
    highlights: [
      {
        icon: "ph-sparkle",
        text: `vd3-ui ${vd3Version} — the only listed release`,
      },
      {
        icon: "ph-git-branch",
        text: "One column, one version",
      },
    ],
    miniIcons: [
      { title: "Releases", icon: "ph-tag" },
      { title: "Breaking changes", icon: "ph-warning-circle" },
      { title: "Roadmap", icon: "ph-map-trifold" },
    ],
    tags: ["Releases", "Tokens", "Lifecycle"],
    meta: {
      icon: "ph-calendar-blank",
      text: `Latest: vd3-ui ${vd3Version}`,
    },
  },
];

type ResourceModalId = "github" | "npm" | "license";

interface EcosystemPackage {
  name: string;
  version: string;
  icon: string;
  accent: string;
  summary: string;
  install: string;
  npmHref: string;
  githubHref: string;
  issuesHref: string;
  releasesHref: string;
  licenseHref: string;
  docsRoute: string;
  docsLabel: string;
}

const ecosystemPackages: EcosystemPackage[] = [
  {
    name: "vd3-ui",
    version: vd3Version,
    icon: "ph-cube",
    accent: "#eab308",
    summary: `${VD3_COMPONENT_EXPORTS} Vue 3 components, ${VD3_COMPOSABLE_MODULES} composables, and Fibonacci token CSS. Clone the repository; do not install the npm package.`,
    install:
      "git clone https://github.com/nostromo-618/vd3-ui.git && cd vd3-ui && pnpm install && pnpm --filter @vanduo-oss/vd3 build",
    npmHref: "https://github.com/nostromo-618/vd3-ui",
    githubHref: "https://github.com/nostromo-618/vd3-ui",
    issuesHref: "https://github.com/nostromo-618/vd3-ui/issues",
    releasesHref: "https://github.com/nostromo-618/vd3-ui/releases",
    licenseHref:
      "https://github.com/nostromo-618/vd3-ui/blob/main/vd3/LICENSE",
    docsRoute: "/components/button",
    docsLabel: "Component docs",
  },
];

interface ResourceCard {
  label: string;
  to?: string;
  href?: string;
  modal?: ResourceModalId;
  linkClass: string;
  cardClass: string;
  icon: string;
  desc: string;
  highlights: Highlight[];
  miniIcons: MiniIcon[];
  tags: string[];
  meta: { icon: string; text: string };
}

const resources: ResourceCard[] = [
  {
    label: "About",
    to: "/about",
    linkClass: "docs-landing-link-about",
    cardClass: "docs-card-about",
    icon: "ph-info",
    desc: "The project and how the VD3 UI ecosystem is organized.",
    highlights: [
      { icon: "ph-users", text: "Who builds the framework" },
      { icon: "ph-tree-structure", text: "How the 3 packages fit together" },
    ],
    miniIcons: [
      { title: "Project", icon: "ph-folder" },
      { title: "Team", icon: "ph-users" },
      { title: "Principles", icon: "ph-compass" },
    ],
    tags: ["Project", "Team", "Principles"],
    meta: { icon: "ph-arrow-right", text: "About page" },
  },
  {
    label: "GitHub",
    href: "https://github.com/nostromo-618/vd3-ui",
    modal: "github",
    linkClass: "docs-landing-link-github",
    cardClass: "docs-card-github",
    icon: "ph-github-logo",
    desc: "The vd3-ui repository: library and docs.",
    highlights: [
      { icon: "ph-code", text: "nostromo-618/vd3-ui" },
      { icon: "ph-git-pull-request", text: "Issues, pull requests & releases" },
    ],
    miniIcons: [
      { title: "Source", icon: "ph-code" },
      { title: "Issues", icon: "ph-bug" },
      { title: "Releases", icon: "ph-tag" },
    ],
    tags: ["vd3", "vd3-docs"],
    meta: { icon: "ph-squares-four", text: "Open the vd3-ui repository" },
  },
  {
    label: "NPM",
    href: "https://github.com/nostromo-618/vd3-ui",
    modal: "npm",
    linkClass: "docs-landing-link-npm",
    cardClass: "docs-card-npm",
    icon: "ph-package",
    desc: "Clone vd3-ui. The library is not installed from the npm registry.",
    highlights: [
      {
        icon: "ph-download-simple",
        text: "git clone https://github.com/nostromo-618/vd3-ui.git",
      },
      {
        icon: "ph-package",
        text: "ESM bundles with full TypeScript declarations",
      },
    ],
    miniIcons: [
      { title: "VD3 UI", icon: "ph-cube" },
      { title: "Docs", icon: "ph-book" },
      { title: "Guides", icon: "ph-compass" },
    ],
    tags: ["vd3", "clone"],
    meta: { icon: "ph-squares-four", text: "Clone vd3-ui" },
  },
  {
    label: "License",
    href: "https://github.com/nostromo-618/vd3-ui/blob/main/vd3/LICENSE",
    modal: "license",
    linkClass: "docs-landing-link-license",
    cardClass: "docs-card-license",
    icon: "ph-scales",
    desc: "Permissive MIT license across the entire VD3 UI ecosystem.",
    highlights: [
      { icon: "ph-check-circle", text: "Use, modify, and distribute freely" },
      {
        icon: "ph-file-text",
        text: "Covers the vd3-ui library and these docs",
      },
    ],
    miniIcons: [
      { title: "MIT", icon: "ph-scales" },
      { title: "Notice", icon: "ph-file-text" },
    ],
    tags: ["MIT", "Open source"],
    meta: { icon: "ph-squares-four", text: "View MIT license & notices" },
  },
];

const activeModal = ref<ResourceModalId | null>(null);

function openResourceModal(modal: ResourceModalId): void {
  activeModal.value = modal;
}

function closeResourceModal(): void {
  activeModal.value = null;
}

function onResourceCardClick(event: MouseEvent, card: ResourceCard): void {
  if (!card.modal) return;
  // Modified and non-primary clicks keep the anchor's open-in-new-tab behavior.
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.button !== 0)
    return;
  event.preventDefault();
  openResourceModal(card.modal);
}
</script>

<template>
  <section id="docs-landing" class="about-section" style="padding-bottom: 6rem">
    <!-- Page Header -->
    <div class="about-header vd-surface vd-surface-noise">
      <div class="vd-container-responsive">
        <h2 style="color: var(--vd-color-primary)">
          <VdIcon name="book-open-text" /> Documentation
        </h2>
        <p class="vd-text-lg vd-text-muted">
          Explore the VD3 UI Ecosystem — UI Components, SVG Charts, Interactive
          Flowchart, Guides, and Changelog
        </p>
      </div>
    </div>

    <div class="vd-container-responsive docs-landing-meta">
      <RouterLink
        id="docs-component-count"
        to="/components/button"
        class="vd-badge vd-badge-outlined docs-landing-meta-badge docs-landing-meta-link"
      >
        <VdIcon name="cube" />
        <span
          >@vanduo-oss/vd3 · {{ VD3_COMPONENT_EXPORTS }} components ·
          {{ VD3_COMPOSABLE_MODULES }} composables</span
        >
      </RouterLink>
      <RouterLink
        to="/guides/getting-started"
        class="vd-badge vd-badge-outlined docs-landing-meta-badge docs-landing-meta-link"
      >
        <VdIcon name="compass" />
        <span>Guides</span>
      </RouterLink>
      <span class="docs-landing-version">Documentation v{{ docsVersion }}</span>
    </div>

    <!-- Main Content -->
    <div class="vd-container-responsive docs-landing-main">
      <div class="docs-landing-grid">
        <RouterLink
          v-for="card in cards"
          :key="card.title"
          :to="card.to"
          class="docs-landing-link"
          :class="card.linkClass"
        >
          <div
            class="vd-card vd-card-glow vd-card-interactive vd-glass about-card docs-landing-card"
            :class="card.cardClass"
          >
            <div class="vd-card-body docs-landing-card-body">
              <i
                :class="`ph ${card.icon} docs-landing-card-icon`"
                aria-hidden="true"
              ></i>
              <div class="docs-landing-card-copy">
                <h4>{{ card.title }}</h4>
                <p>{{ card.desc }}</p>
                <ul
                  class="docs-landing-card-highlights"
                  :aria-label="`${card.title} highlights`"
                >
                  <li v-for="h in card.highlights" :key="h.text">
                    <i :class="`ph ${h.icon}`" aria-hidden="true"></i>
                    {{ h.text }}
                  </li>
                </ul>
                <div class="docs-landing-card-icons" aria-hidden="true">
                  <span
                    v-for="mi in card.miniIcons"
                    :key="mi.title"
                    :title="mi.title"
                  >
                    <i :class="`ph ${mi.icon}`"></i>
                  </span>
                </div>
                <div class="docs-landing-card-tags">
                  <span
                    v-for="tag in card.tags"
                    :key="tag"
                    class="vd-badge vd-badge-outlined docs-landing-tag"
                    >{{ tag }}</span
                  >
                </div>
                <div class="docs-landing-card-meta vd-text-muted">
                  <span>
                    <i :class="`ph ${card.meta.icon}`" aria-hidden="true"></i>
                    {{ card.meta.text }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </RouterLink>
      </div>

      <nav class="docs-landing-resources" aria-label="Resources">
        <h3 class="docs-landing-resources-title">Resources</h3>
        <div class="docs-landing-resources-grid">
          <component
            :is="card.to ? RouterLink : 'a'"
            v-for="card in resources"
            :key="card.label"
            class="docs-landing-link"
            :class="card.linkClass"
            v-bind="
              card.to
                ? { to: card.to }
                : {
                    href: card.href,
                    target: '_blank',
                    rel: 'noopener',
                    'aria-haspopup': card.modal ? 'dialog' : undefined,
                    'data-resource-modal': card.modal,
                  }
            "
            @click="onResourceCardClick($event, card)"
          >
            <div
              class="vd-card vd-card-glow vd-card-interactive vd-glass about-card docs-landing-card"
              :class="card.cardClass"
            >
              <div class="vd-card-body docs-landing-card-body">
                <i
                  :class="`ph ${card.icon} docs-landing-card-icon`"
                  aria-hidden="true"
                ></i>
                <div class="docs-landing-card-copy">
                  <h4>{{ card.label }}</h4>
                  <p>{{ card.desc }}</p>
                  <ul
                    class="docs-landing-card-highlights"
                    :aria-label="`${card.label} highlights`"
                  >
                    <li v-for="h in card.highlights" :key="h.text">
                      <i :class="`ph ${h.icon}`" aria-hidden="true"></i>
                      {{ h.text }}
                    </li>
                  </ul>
                  <div class="docs-landing-card-icons" aria-hidden="true">
                    <span
                      v-for="mi in card.miniIcons"
                      :key="mi.title"
                      :title="mi.title"
                    >
                      <i :class="`ph ${mi.icon}`"></i>
                    </span>
                  </div>
                  <div class="docs-landing-card-tags">
                    <span
                      v-for="tag in card.tags"
                      :key="tag"
                      class="vd-badge vd-badge-outlined docs-landing-tag"
                      >{{ tag }}</span
                    >
                  </div>
                  <div class="docs-landing-card-meta vd-text-muted">
                    <span>
                      <i :class="`ph ${card.meta.icon}`" aria-hidden="true"></i>
                      {{ card.meta.text }}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </component>
        </div>
      </nav>
    </div>
  </section>

  <!-- GitHub Repositories Modal -->
  <VdModal
    :open="activeModal === 'github'"
    title="vd3-ui repository"
    size="lg"
    @update:open="closeResourceModal"
    @close="closeResourceModal"
  >
    <p class="vd-text-sm vd-text-muted vd-mb-4">
      This portfolio copy lives in one repository,
      <strong>nostromo-618/vd3-ui</strong>. Clone it to run the library and
      these docs.
    </p>
    <div class="docs-resource-modal-list">
      <div
        v-for="pkg in ecosystemPackages"
        :key="pkg.name"
        class="docs-resource-pkg-card docs-landing-modal-pkg"
      >
        <div class="docs-resource-pkg-header">
          <span
            class="docs-resource-pkg-icon"
            :style="{ color: pkg.accent }"
            aria-hidden="true"
          >
            <i :class="`ph ${pkg.icon}`"></i>
          </span>
          <div class="docs-resource-pkg-title">
            <code>{{ pkg.name }}</code>
            <span class="vd-badge vd-badge-outlined">v{{ pkg.version }}</span>
          </div>
        </div>
        <p class="docs-resource-pkg-desc">{{ pkg.summary }}</p>
        <div class="docs-resource-pkg-actions">
          <a
            :href="pkg.githubHref"
            target="_blank"
            rel="noopener"
            class="vd-btn vd-btn-primary vd-btn-sm"
          >
            <VdIcon name="github-logo" /> Repository
          </a>
          <a
            :href="pkg.issuesHref"
            target="_blank"
            rel="noopener"
            class="vd-btn vd-btn-outline vd-btn-sm"
          >
            <VdIcon name="bug" /> Issues
          </a>
          <a
            :href="pkg.releasesHref"
            target="_blank"
            rel="noopener"
            class="vd-btn vd-btn-outline vd-btn-sm"
          >
            <VdIcon name="tag" /> Releases
          </a>
          <RouterLink
            :to="pkg.docsRoute"
            class="vd-btn vd-btn-ghost vd-btn-sm"
            @click="closeResourceModal"
          >
            {{ pkg.docsLabel }}
          </RouterLink>
        </div>
      </div>
    </div>
    <template #footer>
      <button
        type="button"
        class="vd-btn vd-btn-outline"
        @click="closeResourceModal"
      >
        Close
      </button>
      <a
        href="https://github.com/nostromo-618/vd3-ui"
        target="_blank"
        rel="noopener"
        class="vd-btn vd-btn-primary"
      >
        <VdIcon name="github-logo" />
        github.com/nostromo-618/vd3-ui
      </a>
    </template>
  </VdModal>

  <!-- NPM Packages Modal -->
  <VdModal
    :open="activeModal === 'npm'"
    title="Clone vd3-ui"
    size="lg"
    @update:open="closeResourceModal"
    @close="closeResourceModal"
  >
    <p class="vd-text-sm vd-text-muted vd-mb-4">
      Clone <strong>nostromo-618/vd3-ui</strong>. The component library in this
      repository is not installed from the npm registry.
    </p>
    <div class="docs-resource-modal-list">
      <div
        v-for="pkg in ecosystemPackages"
        :key="pkg.name"
        class="docs-resource-pkg-card docs-landing-modal-pkg"
      >
        <div class="docs-resource-pkg-header">
          <span
            class="docs-resource-pkg-icon"
            :style="{ color: pkg.accent }"
            aria-hidden="true"
          >
            <i :class="`ph ${pkg.icon}`"></i>
          </span>
          <div class="docs-resource-pkg-title">
            <code>{{ pkg.name }}</code>
            <span class="vd-badge vd-badge-outlined">v{{ pkg.version }}</span>
          </div>
        </div>
        <p class="docs-resource-pkg-desc">{{ pkg.summary }}</p>
        <div class="docs-resource-pkg-install">
          <code>{{ pkg.install }}</code>
        </div>
        <div class="docs-resource-pkg-actions">
          <a
            :href="pkg.npmHref"
            target="_blank"
            rel="noopener"
            class="vd-btn vd-btn-primary vd-btn-sm"
          >
            <VdIcon name="github-logo" /> View on GitHub
          </a>
          <RouterLink
            :to="pkg.docsRoute"
            class="vd-btn vd-btn-outline vd-btn-sm"
            @click="closeResourceModal"
          >
            {{ pkg.docsLabel }}
          </RouterLink>
        </div>
      </div>
    </div>
    <template #footer>
      <button
        type="button"
        class="vd-btn vd-btn-outline"
        @click="closeResourceModal"
      >
        Close
      </button>
      <a
        href="https://github.com/nostromo-618/vd3-ui"
        target="_blank"
        rel="noopener"
        class="vd-btn vd-btn-primary"
      >
        <VdIcon name="github-logo" />
        github.com/nostromo-618/vd3-ui
      </a>
    </template>
  </VdModal>

  <!-- License Modal -->
  <VdModal
    :open="activeModal === 'license'"
    title="MIT License"
    size="lg"
    @update:open="closeResourceModal"
    @close="closeResourceModal"
  >
    <p class="vd-text-sm vd-text-muted vd-mb-4">
      The library in this repository is released under the permissive
      <strong>MIT License</strong>. You are free to use, copy, modify, merge,
      publish, and distribute it in personal and commercial projects, provided
      the copyright and license notice are preserved.
    </p>
    <div class="docs-resource-modal-list">
      <div
        v-for="pkg in ecosystemPackages"
        :key="pkg.name"
        class="docs-resource-pkg-card docs-landing-modal-pkg"
      >
        <div class="docs-resource-pkg-header">
          <span
            class="docs-resource-pkg-icon"
            :style="{ color: pkg.accent }"
            aria-hidden="true"
          >
            <i :class="`ph ${pkg.icon}`"></i>
          </span>
          <div class="docs-resource-pkg-title">
            <code>{{ pkg.name }}</code>
            <span class="vd-badge vd-badge-success">MIT</span>
          </div>
        </div>
        <p class="docs-resource-pkg-desc">{{ pkg.summary }}</p>
        <div class="docs-resource-pkg-actions">
          <a
            :href="pkg.licenseHref"
            target="_blank"
            rel="noopener"
            class="vd-btn vd-btn-primary vd-btn-sm"
          >
            <VdIcon name="scales" /> Read LICENSE
          </a>
          <a
            :href="pkg.githubHref"
            target="_blank"
            rel="noopener"
            class="vd-btn vd-btn-outline vd-btn-sm"
          >
            <VdIcon name="github-logo" /> Repository
          </a>
        </div>
      </div>
    </div>
    <template #footer>
      <button
        type="button"
        class="vd-btn vd-btn-outline"
        @click="closeResourceModal"
      >
        Close
      </button>
      <a
        href="https://github.com/nostromo-618/vd3-ui"
        target="_blank"
        rel="noopener"
        class="vd-btn vd-btn-primary"
      >
        <VdIcon name="github-logo" />
        nostromo-618/vd3-ui
      </a>
    </template>
  </VdModal>
</template>

<style>
/* Docs landing: fixed icon colors only (h4 follows primary); hover keeps icon color */
#docs-landing .docs-card-components .docs-landing-card-icon {
  color: #eab308;
}

#docs-landing .docs-card-components:hover .docs-landing-card-icon {
  color: #eab308 !important;
}

#docs-landing .docs-card-canvas .docs-landing-card-icon {
  color: #10b981;
}

#docs-landing .docs-card-canvas:hover .docs-landing-card-icon {
  color: #10b981 !important;
}

#docs-landing .docs-card-guides .docs-landing-card-icon {
  color: #22c55e;
}

#docs-landing .docs-card-guides:hover .docs-landing-card-icon {
  color: #22c55e !important;
}

#docs-landing .docs-card-changelog .docs-landing-card-icon {
  color: #06b6d4;
}

#docs-landing .docs-card-changelog:hover .docs-landing-card-icon {
  color: #06b6d4 !important;
}

#docs-landing .docs-card-about .docs-landing-card-icon {
  color: #3b82f6;
}

#docs-landing .docs-card-about:hover .docs-landing-card-icon {
  color: #3b82f6 !important;
}

#docs-landing .docs-card-github .docs-landing-card-icon {
  color: #a855f7;
}

#docs-landing .docs-card-github:hover .docs-landing-card-icon {
  color: #a855f7 !important;
}

#docs-landing .docs-card-npm .docs-landing-card-icon {
  color: #f97316;
}

#docs-landing .docs-card-npm:hover .docs-landing-card-icon {
  color: #f97316 !important;
}

#docs-landing .docs-card-license .docs-landing-card-icon {
  color: #ec4899;
}

#docs-landing .docs-card-license:hover .docs-landing-card-icon {
  color: #ec4899 !important;
}

.docs-resource-modal-list {
  display: flex;
  flex-direction: column;
  gap: 0.875rem;
}

.docs-resource-pkg-card,
.docs-landing-modal-pkg {
  display: flex;
  flex-direction: column;
  gap: 0.625rem;
  padding: 1rem 1.125rem;
  border-radius: var(--vd-radius-md, 0.625rem);
  border: 1px solid color-mix(in srgb, var(--vd-border-color) 75%, transparent);
  background: color-mix(in srgb, var(--vd-bg-secondary) 55%, transparent);
}

[data-theme="dark"] .docs-resource-pkg-card,
[data-theme="dark"] .docs-landing-modal-pkg {
  background: var(--vd-bg-primary);
  background-image: none;
  border: 1px solid var(--vd-border-color);
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme]) .docs-resource-pkg-card,
  :root:not([data-theme]) .docs-landing-modal-pkg {
    background: var(--vd-bg-primary);
    background-image: none;
    border: 1px solid var(--vd-border-color);
  }
}

.docs-resource-pkg-header {
  display: flex;
  align-items: center;
  gap: 0.65rem;
}

.docs-resource-pkg-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  border-radius: 0.5rem;
  background: color-mix(in srgb, currentcolor 14%, transparent);
  font-size: 1.15rem;
  flex-shrink: 0;
}

.docs-resource-pkg-title {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem;
  font-weight: 600;
}

.docs-resource-pkg-title code {
  background: transparent;
  padding: 0;
  color: var(--vd-text-primary);
  font-size: 0.95rem;
}

.docs-resource-pkg-desc {
  margin: 0;
  font-size: 0.85rem;
  line-height: 1.45;
  color: var(--vd-text-secondary);
}

.docs-resource-pkg-install {
  padding: 0.45rem 0.7rem;
  border-radius: 0.4rem;
  background: color-mix(in srgb, var(--vd-bg-primary) 80%, transparent);
  border: 1px solid color-mix(in srgb, var(--vd-border-color) 65%, transparent);
  font-size: 0.8rem;
}

.docs-resource-pkg-install code {
  background: transparent;
  padding: 0;
  color: var(--vd-text-primary);
}

[data-theme="dark"] .docs-resource-pkg-install {
  background: var(--vd-bg-secondary);
  border: 1px solid var(--vd-border-color);
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme]) .docs-resource-pkg-install {
    background: var(--vd-bg-secondary);
    border: 1px solid var(--vd-border-color);
  }
}

.docs-resource-pkg-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
}

@media (min-width: 768px) {
  #docs-landing
    .vd-container-responsive
    > .vd-row:first-of-type
    > .vd-col-md-4 {
    margin-bottom: 0;
  }
}
</style>
