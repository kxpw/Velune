---
name: velune-react
description: Build, audit, and maintain accessible React interfaces with the Velune design system, native component CSS, semantic design tokens, themes, and compound components. Use when installing or configuring `velune`, importing from `velune/react`, creating or refactoring pages and templates with Velune components, selecting component props and variants, customizing Velune tokens, or replacing hand-written UI with Velune primitives.
---

# Velune React

Use the current Velune React API and native CSS contract. Treat source types as authoritative.

## Workflow

1. Inspect the target project's package manager, React version, global CSS, and installed `velune` version.
2. Query the needed components before coding:

```bash
node "$SKILL_DIR/scripts/list_components.mjs"
node "$SKILL_DIR/scripts/get_component_docs.mjs" DateRangePicker DropdownMenu
```

Set `SKILL_DIR` to the directory containing this file. Keep the shell working directory at the target project so scripts can inspect its repository or installed `velune` package.

3. Read [references/setup.md](references/setup.md) when installing Velune or correcting CSS imports.
4. Read [references/patterns.md](references/patterns.md) before composing forms, overlays, navigation, or stateful controls.
5. Read [references/theming.md](references/theming.md) only for tokens, theme switching, semantic utilities, or visual overrides.
6. Implement with `velune/react` components and the target application's existing styling system.
7. Verify types, keyboard interaction, focus behavior, responsive layout, and light/dark themes in proportion to the change.

## Current API Guardrails

- Import React components and theme APIs from `velune/react`.
- Do not use removed packages such as `@velune/core`, `@velune/theme`, `@velune/icons`, or any Velune AI package.
- Do not invent `velune/vue`, `velune/solid`, or `velune/svelte` APIs. Those framework entry points are planned, not implemented.
- Use React 18+ and import `velune/react/theme.css` once in global CSS.
- The package's default styling is native CSS. Import `velune/react/tailwind.css`
  only when the application already uses Tailwind CSS 4 and needs Velune's
  namespaced semantic utilities.
- Prefer compound APIs: compose headings and supporting copy with component title and description slots; declare selection items with `Select.Content`, `Select.Group`, and `Select.Item`; compose action menus with `DropdownMenu.Trigger`, `DropdownMenu.Content`, and `DropdownMenu.Item` (`value`, not `id`); use structural parts such as `Card.Header`, `Sheet.Content`, `Dialog.Content`, `Tabs.List`, and `Wizard.Step`.
- Prefer `ThemeToggle` for light/dark switching; use `useThemeToggle` only for custom chrome. Destructive buttons use `tone="danger"`, not a removed `variant="danger"`. Alert tones use `default`, not `neutral`. Text weights are `light | regular | medium | semibold`; tones include `accent` (not a Text `primary` alias).
- Preserve controlled and uncontrolled component contracts. Do not mirror props into local state without a behavioral reason.
- Preserve native form behavior. Use `name` and `form` on selection controls and date fields, plus `startName` and `endName` on `DateRangePicker`; do not synthesize business change events for prop synchronization or form reset.
- Use application icon libraries such as `lucide-react`; Velune does not ship an icon package.

## Styling Rules

- Prefer component props and layout primitives before adding application CSS.
- Use semantic CSS variables for custom styling; avoid copying component internals or hard-coding token values.
- Projects that explicitly import the optional `velune/react/tailwind.css` adapter may use namespaced utilities such as `bg-gs-surface`, `text-gs-text`, and `p-gs-4`.
- Component styles are public CSS exports; prefer the package stylesheet and
  component props over copying implementation classes into application code.
- Customize semantic CSS variables at an application scope; do not target component internals when a public prop expresses the intent.
- Keep selected, checked, and active typography metrically stable. Do not change font weight, padding, or border width in a way that shifts layout.

## Documentation Commands

```bash
# Component list and current public types
node "$SKILL_DIR/scripts/list_components.mjs"
node "$SKILL_DIR/scripts/get_component_docs.mjs" DateRangePicker DropdownMenu

# Implementation and component theme variables
node "$SKILL_DIR/scripts/get_source.mjs" Button
node "$SKILL_DIR/scripts/get_styles.mjs" Button
node "$SKILL_DIR/scripts/get_theme.mjs"

# Bundled guides
node "$SKILL_DIR/scripts/get_docs.mjs" setup
node "$SKILL_DIR/scripts/get_docs.mjs" theming
node "$SKILL_DIR/scripts/get_docs.mjs" patterns
```

Use [references/components.md](references/components.md) for the catalog and common anatomy when source files are unavailable.
