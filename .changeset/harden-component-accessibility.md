---
"velune": patch
---

Harden component accessibility and theme behavior:

- Ensure compact input actions, sidebar actions, and slider controls meet the
  WCAG 2.2 minimum target size.
- Preserve system colors and visible focus outlines in forced-colors mode.
- Use AA-compliant title colors for Alert and Toast and remove unsupported
  required-state ARIA from DatePicker's button trigger.
