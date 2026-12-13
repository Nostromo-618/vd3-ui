<script setup lang="ts">
import DocCodeSnippet from "@/shell/components/DocCodeSnippet.vue";
import GuideLinkCards from "@/shell/components/GuideLinkCards.vue";

const nextLinks = [
  {
    to: "/guides/getting-started",
    icon: "ph-rocket-launch",
    title: "Getting started",
    desc: "Clone this repository and open the docs site.",
    badge: "Guide",
  },
  {
    to: "/guides/framework-integration",
    icon: "ph-download",
    title: "Installation & integration",
    desc: "Clone the repo and wire the VanduoVue plugin.",
    badge: "Guide",
  },
  {
    to: "/guides/runtime-architecture",
    icon: "ph-stack",
    title: "VD3 UI Architecture",
    desc: "Tokens → generated CSS → components & composables.",
    badge: "Guide",
  },
  {
    to: "/components/global-search",
    icon: "ph-magnifying-glass-plus",
    title: "Global search",
    desc: "VdGlobalSearch palette wired to an injected adapter.",
    badge: "Component",
  },
];

// The repositories that make up the vd3 line.
const repos: [string, string, string][] = [
  [
    "vd3",
    "@vanduo-oss/vd3",
    "The design system and Vue 3 component library in this repository. Tokens, CSS, and typed Vd* components. Its only peer dependency is vue >=3.3.",
  ],
  [
    "vd3-docs",
    "this site",
    "The documentation site in this same repository. Live demos render the library from the workspace, not from the npm registry.",
  ],
];

const installVd3 = `git clone https://github.com/nostromo-618/vd3-ui.git
cd vd3-ui
pnpm install
pnpm --filter @vanduo-oss/vd3 build
pnpm dev`;

const usageJs = `import { VdButton, VdIcon } from '@vanduo-oss/vd3';
import '@vanduo-oss/vd3/css';`;
</script>

<template>
  <section id="vd3-ecosystem">
    <h5 class="demo-title">
      <VdIcon name="planet" />VD3 UI Ecosystem
      <code class="vd-text-sm">Guide</code>
    </h5>
    <p class="vd-mb-6">
      This repository is the component library plus this docs site. Clone
      <code>https://github.com/nostromo-618/vd3-ui</code> to try it.
    </p>

    <!-- The vd3 line repos -->
    <div class="vd-row vd-mb-6">
      <div class="vd-col-12">
        <div class="vd-card demo-card">
          <div class="vd-card-header">
            <h6><VdIcon name="git-branch" /> The VD3 UI line</h6>
          </div>
          <div class="vd-card-body">
            <div class="vd-table-responsive">
              <table class="vd-table vd-table-striped">
                <thead>
                  <tr>
                    <th>Repo</th>
                    <th>Package</th>
                    <th>What it is</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="row in repos" :key="row[0]">
                    <td>
                      <code>{{ row[0] }}</code>
                    </td>
                    <td>
                      <code>{{ row[1] }}</code>
                    </td>
                    <td>{{ row[2] }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p class="vd-text-sm vd-text-muted vd-mt-5">
              Both packages live in one git repository.
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Install -->
    <div class="vd-row vd-mb-6">
      <div class="vd-col-12">
        <div class="vd-card demo-card">
          <div class="vd-card-header">
            <h6><VdIcon name="package" /> Install</h6>
          </div>
          <div class="vd-card-body">
            <p class="vd-mb-5">Clone the repository, then import the library:</p>
            <DocCodeSnippet :shell="installVd3" :default-open="true" />
            <p class="vd-mt-5 vd-mb-5">Imports stay on the workspace package:</p>
            <DocCodeSnippet :js="usageJs" :default-open="true" />
          </div>
        </div>
      </div>
    </div>

    <GuideLinkCards
      icon="ph-compass"
      title="Where to go next"
      :links="nextLinks"
    />
  </section>
</template>
