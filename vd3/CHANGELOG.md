# Changelog

Notable changes to `@vanduo-oss/vd3` in this vd3-ui repository.
This file tracks the library only.

## 2.0.0 — 2026-12-05

### Breaking Changes

- **Zero third-party licenses**: Removed `THIRD-PARTY-LICENSES` and all third-party licensed code and assets from `@vanduo-oss/vd3`.
- **Fibonacci-only built-in color system**: Removed Open Color (`tokens/primitive/color.tokens.json`, `--vd-oc-*` tokens, `[data-palette="open-color"]`). **Fibonacci** is now the sole built-in palette and default (`DEFAULTS.PALETTE = "fibonacci"`). External palettes plug in via `paletteOptions` / `setPaletteOptions()` and `[data-palette="..."]` CSS overrides.
- **Zero bundled icon fonts**: Removed vendored Phosphor font files (`icons/phosphor/**`, `css/icons/icons.css`) and the redundant `@vanduo-oss/vd3/css/core` export (`dist/vd3-core.*`). `VdIcon` and all internal component chrome now render minimal first-party Vanduo inline SVGs by default, with live switching via `iconPackOptions` / `setIconPackOptions()` / `setIconPack()`.
- **Clean-room rewrites & Vanduo-native renames**:
  - `expanding-cards.css` / `useExpandingCards` → **Flex Deck** (`flex-deck.css`, `useFlexDeck`, `<VdFlexDeck>`, `.vd-flex-deck*`) with Fibonacci golden-track defaults and global `--vd-radius-scale` adherence.
  - `liquid-gradient.css` / `createLiquidGradient` / `useLiquidGradient` → **Water Field** (`water-field.css`, `createWaterField`, `useWaterField`, `.vd-water-field*`) with an original golden-angle harmonic domain-warped WebGL shader and GPU-native concentric ripple ring buffer.
  - `.vd-navbar-glass` → **Seemore Glass Navbar** unified on Vanduo's `137.508deg` golden-angle specular sheen and `--vd-radius-scale` capsule geometry.
- **`<VdCodeSnippet>` toggle labels**: `toggleLabel` now defaults to `"Show Code"` (was `"View Code"`), and a new `expandedLabel` prop (default `"Hide Code"`) is shown while the snippet is expanded — the header no longer reads "View Code" when the code is already visible.

### Added

- **AI Chat component family (85 components / 47 composables total)**: `VdChat`, `VdChatMessages`, `VdChatMessage`, `VdChatPrompt`, `VdChatPromptSubmit`, `VdChatTyping`, `VdChatShimmer`, `VdChatReasoning`, `VdChatTool`, `VdChatAttachment`, `VdChatPalette` (modal / drawer / draggable-resizable floating window with viewport-clamped geometry and optional `vanduo-chat-*` persistence), plus the general-purpose XSS-safe `VdMarkdown` component and `renderMarkdown()` renderer (code fences highlighted via the built-in `highlightCode`).
  - **`useChat()`**: headless, transport-agnostic chat state machine (`messages`, `status: ready|submitted|streaming|error`, `send`, `stop`, `regenerate`, `setMessages`, `clear`, `remove`) over an AI-SDK-aligned data model (`ChatMessage { id, role, parts[] }` with typed `text|reasoning|tool|file|source` parts) — no vendor SDK dependency.
  - **`useChatWindow()`** + pure geometry helpers (`clampChatWindowPoint`, `clampChatWindowSize`, `resizeChatWindowBox`, `CHAT_WINDOW_*` constants) for the floating window.
  - New `css/components/chat.css` (`vd-chat-*` / `vd-markdown-*` classes, motion tokens only, reduced-motion safe) and 8 new built-in icons (`arrow-up`, `stop`, `paperclip`, `image`, `bot`, `user`, `dots-three`, `wrench`).
  - New `ai-chat` recipe (`recipes/ai-chat.vue`, `skills/recipes/ai-chat.md`) and granular skills for every new export.
- **Pluggable Palette & Icon Pack APIs**: `setPaletteOptions`, `getPaletteOptions`, `useIconPack`, `setIconPackOptions`, `getIconPackOptions`, `setDefaultIconPack`, `getDefaultIconPack`, `setIconPack`, `resetIconPack`, `resolveIcon`, `BUILTIN_ICON_PACK`, plus `VdThemeCustomizer` `:palettes` / `:iconPacks` / `@select:iconPack` support.
- **`<VdFlexDeck>` component**: First-class Vue 3 Flex Deck component with `v-model`, `#item`/`#icon` slots, and full keyboard navigation.
- **Granular per-export agent skills (`skills/`)**: Lean `SKILL.md` index backed by 85 `skills/components/*.md`, 47 `skills/composables/*.md`, and `skills/recipes/*.md` files with compiler-verified API blocks (`pnpm run skills:generate`).
- **`<VdStepper>`, `<VdDatepicker>`, `<VdTimepicker>`, `<VdGoldenSection>`, `<VdGoldenBento>`, and `useSlider`**: New first-class Vue 3 components (with `StepperStep`, `DateRangeValue`, `GoldenSectionVariant`, `GoldenSectionOrientation`, `GoldenSectionAspect`, `GoldenSurfaceName`, and `GoldenBentoDirection` types), golden-ratio stage/bento CSS (`components/golden-section.css`) and recipes (`recipes/golden-section-row.vue`, `recipes/golden-bento.vue`), plus `useSlider` CSS progress sync composable.
- **Core Component Polishing**:
  - **Stepper**: Directional `circle -> rail -> circle` GPU-composited (`scaleX` / `scaleY`) progression, automatic checkmark/number swapping in `useStepper`, unified `--vd-color-primary` steps (with `.vd-stepper-success` opt-in), and centered vertical rails.
  - **Datepicker & Timepicker**: Nuxt-inspired `« [ ‹ ] Month Year [ › ] »` header with keyboard-focusable title drill-up, inline calendar mode, date-range selection, `Today`/`Clear` & `Now`/`Clear` footers, and dual-mode (`columns` + `list`) Timepicker with trailing input icons.
  - **Slider & Switch**: Live `--vd-slider-progress` track fill, `:focus-visible` thumb halo, ticks/marks, floating tooltip, dual-thumb range mode (`v-model="[min, max]"`), and rebalanced golden-ratio Switch pills (`34×20`, `44×26`, `55×34`) preserving checked contrast when disabled.
  - **Button, Button Group & Flow**: True `1:1` `.vd-btn-icon` + `.vd-btn-circle`, neutral `.vd-btn-outline`, solid `.vd-btn-group` segment dividers, segmented `v-model` & `toolbar` roving keyboard nav on `VdButtonGroup`, frosted high-contrast `VdFlow` controls, `>=24×24px` indicator targets, WCAG Pause/Play autoplay toggle, and full `VdFlow` prop parity.
