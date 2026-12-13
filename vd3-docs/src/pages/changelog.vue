<script setup lang="ts">
// The changelog documents the vd3-ui portfolio copy.
// It lists only @vanduo-oss/vd3 2.0.0. It does not track docs-site changes.
import { onMounted, ref } from "vue";
import { useAffix, VdIcon } from "@vanduo-oss/vd3";

// Sticky column headers via vd3's own affix composable (dogfooding): useAffix
// wires every `.vd-affix` inside `root` — position: sticky + an `.is-stuck`
// border toggled by a sentinel + IntersectionObserver. SSR-safe (onMounted).
// Visual `top` is `--docs-affix-offset`; copy its computed px onto the
// data attribute before useAffix reads it (observer + inline custom prop).
const root = ref<HTMLElement | null>(null);

onMounted(() => {
  const host = root.value;
  if (!host) return;
  const probe = document.createElement("div");
  probe.style.cssText =
    "position:absolute;visibility:hidden;pointer-events:none;top:var(--docs-affix-offset)";
  document.documentElement.appendChild(probe);
  const px = Math.round(parseFloat(getComputedStyle(probe).top));
  probe.remove();
  if (!Number.isFinite(px) || px < 0) return;
  host.querySelectorAll<HTMLElement>(".changelog-col-head").forEach((el) => {
    el.setAttribute("data-vd-affix-offset", String(px));
  });
});

useAffix(root);
</script>

<template>
  <section id="changelog" ref="root">
    <div class="changelog-header vd-surface vd-surface-noise">
      <div class="vd-container-responsive">
        <h2 style="color: var(--vd-color-primary)">
          <VdIcon name="scroll" style="color: var(--vd-color-primary)" />
          Changelog
        </h2>
        <p class="vd-text-lg vd-text-muted">
          Release notes for <strong>vd3-ui</strong> —
          <code>@vanduo-oss/vd3</code> 2.0.0, the Vue 3 design system and
          component library in this repository.
        </p>
      </div>
    </div>

    <div class="vd-container-responsive changelog-grid">
      <div class="changelog-col">
        <div class="changelog-col-head vd-affix">
          <h3 class="changelog-col-title">
            <VdIcon name="atom" style="color: var(--vd-color-primary)" /><code
              >vd3-ui</code
            >
          </h3>
          <p class="changelog-col-sub">
            The Vue 3 design system and component library, version 2.0.0.
          </p>
        </div>
        <article class="version-card" id="vd3-2-0-0">
          <header class="version-header">
            <span
              class="vd-badge vd-badge-primary"
              style="font-size: 1rem; padding: 0.5rem 1rem"
              >v2.0.0</span
            >
            <span style="color: var(--vd-text-secondary); font-size: 0.95rem">
              <VdIcon name="calendar" class="mr-1" />December 2026
            </span>
            <span class="vd-badge vd-badge-outline" style="font-size: 0.75rem"
              >Latest</span
            >
          </header>
          <div class="version-body">
            <div class="vd-row">
              <div class="vd-col-12">
                <p class="vd-text-muted" style="margin: 0 0 1.25rem">
                  <strong
                    >Zero third-party licenses, Fibonacci-only default palette,
                    pluggable icon packs, and clean-room component
                    rewrites</strong
                  >
                  — <code>@vanduo-oss/vd3</code> now ships 100% first-party MIT
                  code and assets with zero bundled third-party licenses,
                  first-party SVG chrome icons, a pluggable palette &amp; icon
                  adapter API, clean-room <code>VdFlexDeck</code>,
                  <code>WaterField</code>, and Seemore Glass navbar
                  implementations, plus the new <code>VdStepper</code>,
                  <code>VdDatepicker</code>, <code>VdTimepicker</code>, and
                  <code>useSlider</code> exports.
                </p>
                <div class="change-group">
                  <h5>Breaking Changes</h5>
                  <ul class="change-list">
                    <li class="change-item">
                      <VdIcon
                        name="shield-check"
                        style="color: var(--vd-color-primary)"
                      />
                      <div>
                        <strong>Zero third-party licenses</strong>
                        <p>
                          Removed <code>THIRD-PARTY-LICENSES</code> and all
                          third-party licensed tokens, icon fonts, and derived
                          code from <code>@vanduo-oss/vd3</code>.
                        </p>
                      </div>
                    </li>
                    <li class="change-item">
                      <VdIcon
                        name="palette"
                        style="color: var(--vd-color-primary)"
                      />
                      <div>
                        <strong>Fibonacci-only built-in color system</strong>
                        <p>
                          Removed bundled Open Color (<code>--vd-oc-*</code>)
                          from the package.
                          <RouterLink to="/core/color-palette"
                            >Fibonacci (OKLCH)</RouterLink
                          >
                          is now the sole built-in palette and default, with
                          <code>secondary</code> placed at golden-angle harmonic
                          <code>k = 5</code> (seafoam-teal). External palettes
                          (Open Color, Radix, Catppuccin) plug in via
                          <code>paletteOptions</code>.
                        </p>
                      </div>
                    </li>
                    <li class="change-item">
                      <VdIcon
                        name="images"
                        style="color: var(--vd-color-primary)"
                      />
                      <div>
                        <strong>Zero bundled icon fonts</strong>
                        <p>
                          Removed vendored Phosphor font files and the redundant
                          <code>@vanduo-oss/vd3/css/core</code> export.
                          <RouterLink to="/core/icons">VdIcon</RouterLink> and
                          internal chrome render minimal first-party Vanduo
                          inline SVGs by default, with live switching via
                          <code>iconPackOptions</code> and
                          <code>useIconPack()</code>.
                        </p>
                      </div>
                    </li>
                    <li class="change-item">
                      <VdIcon
                        name="cards"
                        style="color: var(--vd-color-primary)"
                      />
                      <div>
                        <strong
                          >Flex Deck, Water Field &amp; Seemore Glass
                          Navbar</strong
                        >
                        <p>
                          Replaced <code>expanding-cards</code> with
                          <RouterLink to="/components/flex-deck"
                            >VdFlexDeck</RouterLink
                          >
                          (<code>useFlexDeck</code>, global
                          <code>--vd-radius-scale</code> adherence), replaced
                          <code>liquid-gradient</code> with
                          <RouterLink to="/effects/water-field"
                            >WaterField</RouterLink
                          >
                          (<code>createWaterField</code> /
                          <code>useWaterField</code>), and unified
                          <RouterLink to="/components/navbar"
                            >Seemore Glass Navbar</RouterLink
                          >
                          on Vanduo's <code>137.508deg</code> golden-angle
                          sheen.
                        </p>
                      </div>
                    </li>
                  </ul>
                </div>
                <div class="change-group">
                  <h5>Added</h5>
                  <ul class="change-list">
                    <li class="change-item">
                      <VdIcon
                        name="robot"
                        style="color: var(--vd-color-success)"
                      />
                      <div>
                        <strong>AI Chat component family</strong>
                        <p>
                          New
                          <RouterLink to="/components/chat"
                            >chat components</RouterLink
                          >: <code>VdChat</code>, <code>VdChatMessages</code>,
                          <code>VdChatMessage</code>, <code>VdChatPrompt</code>,
                          <code>VdChatPromptSubmit</code>,
                          <code>VdChatTyping</code>, <code>VdChatShimmer</code>,
                          <code>VdChatReasoning</code>, <code>VdChatTool</code>,
                          <code>VdChatAttachment</code>,
                          <code>VdChatPalette</code> (modal / drawer /
                          draggable-resizable floating window), the XSS-safe
                          <code>VdMarkdown</code> +
                          <code>renderMarkdown()</code>, and the headless
                          transport-agnostic <code>useChat()</code> /
                          <code>useChatWindow()</code> over an AI-SDK-aligned
                          <code>parts</code> data model — all 100% first-party,
                          zero new dependencies.
                        </p>
                      </div>
                    </li>
                    <li class="change-item">
                      <VdIcon
                        name="swatches"
                        style="color: var(--vd-color-success)"
                      />
                      <div>
                        <strong>Pluggable Palette &amp; Icon Pack APIs</strong>
                        <p>
                          Added <code>setPaletteOptions</code>,
                          <code>getPaletteOptions</code>,
                          <code>useIconPack</code>,
                          <code>setIconPackOptions</code>,
                          <code>setIconPack</code>,
                          <code>BUILTIN_ICON_PACK</code>, and
                          <RouterLink to="/components/theme-customizer"
                            >VdThemeCustomizer</RouterLink
                          >
                          <code>:palettes</code> / <code>:iconPacks</code>
                          support.
                        </p>
                      </div>
                    </li>
                    <li class="change-item">
                      <VdIcon
                        name="steps"
                        style="color: var(--vd-color-success)"
                      />
                      <div>
                        <strong
                          ><code>VdStepper</code>, <code>VdDatepicker</code>,
                          <code>VdTimepicker</code> &amp;
                          <code>useSlider</code></strong
                        >
                        <p>
                          New first-class Vue 3 components —
                          <RouterLink to="/components/stepper"
                            ><code>VdStepper</code></RouterLink
                          >
                          (with the <code>StepperStep</code> type),
                          <RouterLink to="/components/datepicker"
                            ><code>VdDatepicker</code></RouterLink
                          >
                          (with the <code>DateRangeValue</code> type),
                          <RouterLink to="/components/timepicker"
                            ><code>VdTimepicker</code></RouterLink
                          >, and
                          <RouterLink to="/components/slider"
                            ><code>VdSlider</code> with the
                            <code>useSlider</code> composable</RouterLink
                          >
                          for CSS progress sync.
                        </p>
                      </div>
                    </li>
                    <li class="change-item">
                      <VdIcon
                        name="grid-four"
                        style="color: var(--vd-color-success)"
                      />
                      <div>
                        <strong
                          ><code>VdGoldenSection</code>,
                          <code>VdGoldenBento</code> &amp; Granular Agent
                          <code>skills/</code></strong
                        >
                        <p>
                          Added
                          <RouterLink to="/core/golden-sections"
                            ><code>VdGoldenSection</code></RouterLink
                          >
                          (<code>row</code> / <code>tile</code> variants),
                          <code>VdGoldenBento</code> (1..6 Fibonacci spiral
                          grid), <code>golden-section.css</code> copy-paste
                          recipes, and split <code>SKILL.md</code> into a lean
                          index backed by 73 component and 45 composable guides
                          under <code>skills/</code>.
                        </p>
                      </div>
                    </li>
                  </ul>
                </div>
                <div class="change-group">
                  <h5>Changed</h5>
                  <ul class="change-list">
                    <li class="change-item">
                      <VdIcon
                        name="steps"
                        style="color: var(--vd-color-primary)"
                      />
                      <div>
                        <strong>Stepper upgrade</strong>
                        <p>
                          <RouterLink to="/components/stepper"
                            >Stepper</RouterLink
                          >
                          gains a directional
                          <code>circle -&gt; rail -&gt; circle</code>
                          GPU-composited (<code>scaleX</code> /
                          <code>scaleY</code>) progression, automatic checkmark
                          &harr; step-number swapping in
                          <code>useStepper</code>, unified
                          <code>--vd-color-primary</code> steps with a
                          <code>.vd-stepper-success</code> opt-in, and centered
                          vertical rails.
                        </p>
                      </div>
                    </li>
                    <li class="change-item">
                      <VdIcon
                        name="calendar-dots"
                        style="color: var(--vd-color-primary)"
                      />
                      <div>
                        <strong>Datepicker &amp; Timepicker upgrade</strong>
                        <p>
                          <RouterLink to="/components/datepicker"
                            ><code>VdDatepicker</code></RouterLink
                          >
                          and
                          <RouterLink to="/components/timepicker"
                            ><code>VdTimepicker</code></RouterLink
                          >
                          add a Nuxt-inspired
                          <code>« [ ‹ ] Month Year [ › ] »</code> header with
                          keyboard-focusable title drill-up, inline calendar
                          mode, date-range selection, <code>Today</code>/<code
                            >Clear</code
                          >
                          &amp; <code>Now</code>/<code>Clear</code> footers, and
                          a dual-mode (<code>columns</code> + <code>list</code>)
                          Timepicker with trailing input icons.
                        </p>
                      </div>
                    </li>
                    <li class="change-item">
                      <VdIcon
                        name="sliders-horizontal"
                        style="color: var(--vd-color-primary)"
                      />
                      <div>
                        <strong>Slider &amp; Switch upgrade</strong>
                        <p>
                          <RouterLink to="/components/slider"
                            ><code>VdSlider</code></RouterLink
                          >
                          adds a live <code>--vd-slider-progress</code> track
                          fill, <code>:focus-visible</code> thumb halo,
                          ticks/marks, a floating tooltip, and dual-thumb range
                          mode (<code>v-model="[min, max]"</code>);
                          <RouterLink to="/components/switch"
                            ><code>VdSwitch</code></RouterLink
                          >
                          pills are rebalanced to golden-ratio
                          <code>34×20</code>, <code>44×26</code>,
                          <code>55×34</code> sizes and preserve checked contrast
                          when disabled.
                        </p>
                      </div>
                    </li>
                    <li class="change-item">
                      <VdIcon
                        name="cursor-click"
                        style="color: var(--vd-color-primary)"
                      />
                      <div>
                        <strong>Button, Button Group &amp; Flow upgrade</strong>
                        <p>
                          True <code>1:1</code> <code>.vd-btn-icon</code> +
                          <code>.vd-btn-circle</code> on
                          <RouterLink to="/components/button"
                            ><code>VdButton</code></RouterLink
                          >, neutral <code>.vd-btn-outline</code>, solid
                          <code>.vd-btn-group</code> segment dividers, segmented
                          <code>v-model</code> &amp; <code>toolbar</code> roving
                          keyboard nav on
                          <RouterLink to="/components/button-groups"
                            ><code>VdButtonGroup</code></RouterLink
                          >, and frosted high-contrast
                          <RouterLink to="/components/flow"
                            ><code>VdFlow</code></RouterLink
                          >
                          controls with <code>&ge;24×24px</code> indicator
                          targets, a WCAG Pause/Play autoplay toggle, and full
                          <code>VdFlow</code> prop parity.
                        </p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style>
.changelog-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 2.5rem;
  align-items: start;
  max-width: 920px;
  margin: 0 auto;
  padding: 3rem 1rem;
}

.changelog-col {
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
  min-width: 0;
}

.changelog-col .version-card {
  margin-bottom: 0;
}

.changelog-col-head.vd-affix {
  padding: 0.9rem 1.15rem;
  min-height: 7.25rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  background-color: var(--vd-card-bg);
  color: var(--vd-text-primary);
  border: 2px solid var(--vd-color-primary);
  border-radius: var(--vd-card-border-radius);
  top: var(--docs-affix-offset);

  --vd-affix-z-index: 10;
  --vd-affix-shadow: var(--vd-shadow-lg);
}

.changelog-col-title {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin: 0 0 0.35rem;
  font-size: 1.2rem;
}

.changelog-col-sub {
  margin: 0;
  color: var(--vd-text-secondary);
  font-size: 0.9rem;
}
</style>
