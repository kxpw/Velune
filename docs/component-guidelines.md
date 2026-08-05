# Component Code Guidelines

How a Velune component is structured and implemented. Public API naming
(callbacks, controlled state, slot names, vocabulary) lives in
[`api-naming.md`](./api-naming.md); this document covers everything else.
Source under `packages/react/src/` is authoritative when the two disagree.

## Directory Anatomy

Every component lives in a kebab-case directory under `packages/react/src/`
and contains exactly these files (PascalCase, matching the export name):

| File | Purpose | Required |
| --- | --- | --- |
| `Component.tsx` | Implementation and compound slot assembly | yes |
| `Component.types.ts` | All public prop and value types | yes |
| `Component.classes.ts` | Stable semantic class recipes; no React imports | yes |
| `Component.css` | Token-backed native CSS in the `components` layer | yes |
| `Component.test.tsx` | Behavior, keyboard, ref forwarding, prop passthrough | yes |
| `Component.a11y.test.tsx` | axe-core checks across key states | yes |
| `Component.stories.tsx` | Storybook coverage of variants and states | yes |
| `Component.type-test.tsx` | Compile-time API assertions | when the API has unions/overloads worth pinning (e.g. `asChild`, single/multiple modes) |
| `index.ts` | Public re-exports only | yes |

No other file shapes: helpers shared by two or more components move to
`src/shared/`; helpers used by one component stay in its `Component.tsx`
unless size forces a colocated module.

## Types (`Component.types.ts`)

- Every consumer-visible prop type is declared and exported here — never
  inline in the `.tsx` file. Name types `ComponentProps`,
  `ComponentSlotProps`, `ComponentVariant`, `ComponentSize`, etc.
- Extend the matching DOM attribute type (`HTMLAttributes<HTMLDivElement>`,
  `ButtonHTMLAttributes<…>`) and `Omit` only what the component overrides.
- Shared semantic unions are aliased, not redeclared:
  `export type AlertTone = FeedbackTone;`.
- Document non-obvious props with JSDoc, stating defaults as
  `` /** … Default: `md`. */ `` so the docs API reference can surface them.
- Mutually exclusive prop combinations (e.g. `as` vs `asChild`, single vs
  multiple selection) are modeled as discriminated unions, not runtime
  checks alone.

## Styles (`Component.classes.ts`)

- Recipes are pure functions built with `clsx` and
  `shared/recipe.ts#createRecipe` — no React, no state.
- Export a public `componentClasses(options)` recipe so consumers can apply
  the look to arbitrary elements (the `buttonClasses` pattern). Slot-level
  class helpers are exported alongside it.
- Recipes return only stable `gs-*` component and modifier classes. Tailwind
  utilities, arbitrary-value classes, and visual declarations do not belong
  in TypeScript.
- Class roots keep the historical `gs-` prefix and may compress multi-word
  names (`gs-textarea`). They are not required to match the export name.
- Interactive variants still accept an `interactive` flag so disabled and
  loading elements do not receive an enabled-state modifier.

## Native CSS (`Component.css`)

- Wrap component rules in `@layer components` and keep selectors low
  specificity: one stable class plus a native, ARIA, or `data-*` state.
- Components consume semantic CSS variables only. Hard-coded colors, spacing,
  radius, type, shadows, or motion values are not allowed. New visual values
  start as tokens under `src/theme/`.
- Use logical properties for direction-sensitive layout. Components must work
  under `dir="rtl"` without a mirrored stylesheet.
- Motion names exact properties and honors both
  `prefers-reduced-motion: reduce` and `data-reduced-motion="true"`.
- Interactive selectors exclude disabled and loading states. Visual state
  attributes must have the matching native or ARIA state in the component.
- Register every stylesheet in `src/component-styles.css`; Lightning CSS
  bundles that manifest into the public `theme.css` entry.

## Implementation (`Component.tsx`)

- Components that render a DOM node use `forwardRef` and compose incoming
  refs with `shared/compose-refs`.
- Set `displayName` on every part: `"Component"` for the root,
  `"Component.Slot"` for slots. Assemble compounds with
  `Object.assign(Root, { Slot, … })`; declaration-order slots use
  `shared/compound-slot`.
- Reuse shared primitives instead of re-implementing them: `Portal`,
  `focus-trap`, `overlay-stack`, `dialog-surface`,
  `use-dismissible-floating` / `use-floating-position`,
  `keyboard-navigation`, `Slot` (asChild), `polymorphic` (`as`).
- Never call `useLayoutEffect` directly — import
  `useIsomorphicLayoutEffect` from `shared/use-isomorphic-layout-effect`
  so server rendering stays warning-free.
- Internal event handlers must compose the consumer's handler, never
  replace it: destructure the handler from props, call it first, and skip
  the internal behavior when `event.defaultPrevented` is set.
- Controlled/uncontrolled pairs follow the triad rules in `api-naming.md`;
  uncontrolled state lives in the component, controlled props always win.
- Spread rest props onto the root element and merge `className` last so
  consumer classes append after recipe classes.
- Client-only modules rely on the build step to inject `"use client"`; do
  not add the directive by hand.

## Exports And Registration

Adding or renaming a component touches all of:

1. `src/<component>/index.ts` — export the component and every public type.
2. `src/index.ts` — re-export both.
3. `packages/react/package.json` `exports` — per-component entry.
4. `apps/docs/src/component-data.ts`, `component-examples.ts` — catalog and
   examples (checked by `tooling/scripts` and `api-reference.test.ts`).
5. `apps/storybook` stories and, for user-visible changes, a changeset.

`pnpm verify` runs the architecture checks that enforce most of this list.

## Accessibility Baseline

- Every interactive pattern implements the corresponding WAI-ARIA design
  pattern (roles, `aria-*`, keyboard map) — this is what the hand-rolled
  primitives exist for.
- Prefer native HTML semantics before adding ARIA roles. Pointer targets are at
  least 24 by 24 CSS pixels unless they meet a WCAG 2.2 spacing exception.
- `*.a11y.test.tsx` runs axe-core against the default and key variant
  states; keyboard behavior is asserted in the unit test.
- Storybook runs WCAG 2.2 AA axe rules as errors. Playwright checks every
  component preview in a real browser and keeps visual baselines across light,
  dark, and high-contrast themes.
- Icon-only controls require an accessible name (`aria-label` prop or a
  documented `*Label` prop such as `closeLabel`).
- Loading states set `aria-busy` and keep the control focusable unless
  genuinely disabled.
- Focused controls must remain visible when overlays or sticky content are
  present. Theme CSS must preserve focus and system colors under
  `forced-colors: active`.
