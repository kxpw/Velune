---
"velune": minor
---

Align the component library with the Warm Editorial Utility design tokens.

- Replace the default color ramps with Biscuit, Celadon, Clay, Oxblood, and
  warm-gray values, align generated porcelain themes with the same palette,
  and use accessible foreground mappings for status and primary-action colors.
- Add the complete typography, radius, elevation, and motion scales, including
  semantic heading line heights, 600 weight, 10px/16px/24px surfaces, Shadow 4,
  enter/exit easing, and 120ms press feedback.
- Update component recipes to use role-based radii, typography, elevations,
  selected colors, and restrained button, card, panel, and progress motion.
- Add the `tertiary` Button variant, distinct accessible primary, secondary,
  tertiary, ghost, danger, and disabled treatments, and outlined or filled
  Pagination current-page treatments.
- Add dedicated porcelain card, feedback, navigation, table, pagination, and
  forced-colors component tokens instead of borrowing unrelated semantic roles.
- Add `semibold` to `TextWeight` and use semibold sans typography by default for
  heading-sized Text components.
