---
"velune": minor
---

Ship the component-library modernization and stability work as one release.

New components and capabilities:

- Add Alert, Breadcrumb, Slider, Combobox, and Sidebar with accessible compound
  slots, controlled state, keyboard support, responsive navigation modes, and
  mobile Sheet behavior.
- Extend Table and VirtualTable with custom sorting, sticky fixed columns,
  expandable trees, optimized row-key caching, and safer interactive cells.
- Add Standard Schema form validation, responsive layout props, Button
  `asChild` and style recipes, additional component variants and slots,
  `toast.promise`, and shared modal/drawer behavior.
- Replace external slider, dropdown, and date-range primitives with smaller
  in-house implementations while preserving documented behavior.

Public API changes:

- **Breaking:** Rename Modal to Dialog, Drawer to Sheet, Collapse to Accordion,
  Divider to Separator, Dropdown to DropdownMenu, and `Tabs.Panel` to
  `Tabs.Content`.
- **Breaking:** Rename Separator `tone` to `variant` and `SeparatorTone` to
  `SeparatorVariant`; remove Stack `spacing` in favor of responsive `gap`.
- Standardize high-level value callbacks on `onValueChange`, including
  Checkbox, Switch, Pagination, Wizard, and Form, while native inputs retain
  DOM `onChange`.
- Pass item keys to DropdownMenu action callbacks, standardize shared feedback
  tones, polymorphic `as`, and component API vocabulary.
- Remove deprecated theme and component compatibility aliases, including
  `error-tint`, Alert `neutral`, Button `danger`, and Table's `virtualized`
  bridge.

Accessibility, behavior, and theming:

- Harden disabled and canceled-event behavior across slotted buttons, menus,
  popovers, Sidebar, date controls, and tables; close floating layers when
  focus leaves and preserve correct focus restoration.
- Complete native form submission, reset, and committed `change` behavior for
  Select, Combobox, Switch, DatePicker, and DateRangePicker through a shared
  form-control adapter.
- Meet WCAG 2.2 target-size and AA contrast requirements, preserve focus and
  system colors in forced-colors mode, and disable Slider motion when reduced
  motion is requested.
- Improve portal theme coordination, high-contrast controls, generated theme
  CSS, ThemeToggle semantics, floating-layer motion, and shared visual recipes.
- Use SSR-safe layout effects and add `"use client"` directives to published
  component entries for React Server Components.

Release engineering:

- Freeze all published runtime and TypeScript APIs behind a reviewed manifest.
- Add Linux visual regression baselines for light, dark, and high-contrast
  themes.
- Verify packed releases through ESM/CJS resolution, React 18 and 19 SSR, and
  production Vite consumer builds.
