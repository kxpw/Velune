---
"velune": minor
---

Ship every React component with token-backed native CSS compiled by Lightning
CSS. Applications now load the complete reset, tokens, accessibility baseline,
and component styles with one import:

```css
@import "velune/react/theme.css";
```

Tailwind CSS is no longer required. Projects that use Velune's namespaced
Tailwind utilities can continue importing `velune/react/tailwind.css`; the
adapter remains available and its Tailwind peer dependency is optional.

This changes the historical meaning of `theme.css` from a token-oriented theme
entry to the complete component-library stylesheet. Remove separate
`tokens.css`, `base.css`, and `tailwind.css` imports unless the optional utility
adapter is still needed.
