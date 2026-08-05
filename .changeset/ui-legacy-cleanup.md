---
"velune": patch
---

Unify shared UI behavior and remove obsolete internal compatibility code.

- Keep calendar month navigation and keyboard focus within selectable dates.
- Restore floating-control focus only after a controlled overlay actually closes.
- Keep Combobox active options enabled and make segmented date navigation RTL-aware.
- Use canonical component animations when the Tailwind compatibility adapter is loaded.
