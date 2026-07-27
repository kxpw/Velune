---
"velune": minor
---

Align public component names with shadcn/ui conventions and finish value-callback rules:

- Rename `Modal` → `Dialog`, `Drawer` → `Sheet`, `Collapse` → `Accordion`, `Divider` → `Separator`, `Dropdown` → `DropdownMenu`, and `Tabs.Panel` → `Tabs.Content`.
- Keep historical `gs-*` CSS class roots unchanged.
- Checkbox uses `onValueChange(boolean)` instead of DOM `onChange` (aligned with Switch).
- Document conventions in `docs/api-naming.md`.
