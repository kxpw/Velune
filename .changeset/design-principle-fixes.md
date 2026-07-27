---
"velune": patch
---

Component design-principle fixes from a library-wide audit:

- `DropdownMenu.Item` now composes consumer `onClick` / `onMouseEnter`
  handlers instead of silently overwriting them; `event.preventDefault()`
  in a consumer `onClick` cancels item activation.
- `Portal`, `Tabs`, and `TextArea` use an SSR-safe isomorphic layout effect,
  removing React `useLayoutEffect` warnings during server rendering.
