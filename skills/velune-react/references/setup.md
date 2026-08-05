# Velune React Setup

## Requirements

- React and React DOM 18 or newer
- A global CSS entry

## Install

```bash
pnpm add velune react react-dom
```

Use the target project's package manager instead of changing package managers.

## Global CSS

Load Velune's complete native stylesheet:

```css
@import "velune/react/theme.css";
```

Tailwind is not required. Projects that already use Tailwind CSS 4 may also
import `velune/react/tailwind.css` to enable Velune's optional semantic
utilities; that adapter includes the native component stylesheet.

## Root Provider

Use one provider near the application root when the app needs explicit theme state, high contrast, reduced motion, or generated brand tokens:

```tsx
import { ThemeProvider } from "velune/react";
import "./globals.css";

export function App() {
  return (
    <ThemeProvider theme="system">
      <Routes />
    </ThemeProvider>
  );
}
```

Static applications can consume the CSS tokens without a provider. Overlay components inherit provider state through the document root.

## First Component

```tsx
import { Button, Input, Stack } from "velune/react";

export function SignInForm() {
  return (
    <Stack as="form" gap="4">
      <Input type="email" fullWidth>
        <Input.Label>Email</Input.Label>
      </Input>
      <Button type="submit">Continue</Button>
    </Stack>
  );
}
```

## Troubleshooting

- Missing component styles: confirm `velune/react/theme.css` is loaded once in global CSS.
- Missing optional utilities: confirm Tailwind CSS 4 processes `velune/react/tailwind.css` and scans the application's own source files.
- Old imports: replace `@velune/core` and `@velune/theme` with `velune/react` and CSS subpath exports.
- Empty overlays: keep `ThemeProvider` at the application root so portal content inherits active theme attributes.
