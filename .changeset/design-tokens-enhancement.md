---
"velune": minor
"@velune/react": minor
---

Improve the native styling and design-token system.

- Ship every React component with token-backed native CSS compiled by Lightning
  CSS. Applications can load the reset, tokens, accessibility baseline, and
  component styles with `@import "velune/react/theme.css"`.
- Remove the published Tailwind adapter and Tailwind peer dependency. The
  `theme.css` entry now replaces separate `tokens.css`, `base.css`, and
  `tailwind.css` imports.
- Convert spacing, sizing, radius, shadow, typography, and breakpoint tokens
  from fixed pixels to equivalent `rem` values so interfaces respond to browser
  font-size preferences while retaining their default appearance.
- Add fluid typography tokens from `--font-size-xs-fluid` through
  `--font-size-4xl-fluid`, using `clamp()` for responsive scaling.
- Add extended radius and shadow tokens, including `--radius-2xl`,
  `--radius-3xl`, `--shadow-level-0-5`, and inset shadow variants.
- Add semantic accent, link, and highlight color tokens with light, dark, high
  contrast, and forced-colors support.
- Add the `Link` component with variants, underline controls, secure external
  link behavior, native styles, documentation, and a per-component export.
- Add intuitive color aliases and the `getColorScale()` and `isColorAlias()`
  TypeScript utilities while retaining the existing color names.
- Keep calendar navigation within selectable dates, restore floating-control
  focus only after controlled overlays close, keep Combobox active options
  enabled, and make segmented date navigation RTL-aware.
