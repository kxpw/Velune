---
"velune": minor
---

Standardize remaining API naming deviations:

- **Breaking:** `Separator` prop `tone` is renamed to `variant` (`tone` is now
  reserved for semantic color intent); `SeparatorTone` is renamed to
  `SeparatorVariant` and the rendered data attribute is `data-variant`.
- `DropdownMenu.Item`'s `onAction` now receives the item's `value` key,
  matching the menu-level `onAction(key)` signature. Existing zero-argument
  handlers keep working.
- `ToastTone` is now an alias of the shared `FeedbackTone` union (same
  members) instead of a duplicate declaration.
- Document dismissal/activation callbacks, variant/tone/size vocabulary, and
  sanctioned exceptions in `docs/api-naming.md`; add
  `docs/component-guidelines.md` for component code structure rules.
