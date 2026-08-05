# Velune

Velune is an accessible React component system built with TypeScript, native
CSS, and semantic design tokens.

> Velune is currently pre-1.0. Public APIs may change between minor releases.

## Install

```bash
pnpm add velune@beta
```

Velune requires React 18 or newer.

Import the complete native stylesheet once in your application CSS entry:

```css
@import "velune/react/theme.css";
```

The optional `velune/react/tailwind.css` compatibility adapter remains
available for projects that use Velune's semantic Tailwind utilities.

## Use

```tsx
import { Button } from "velune/react";

export function App() {
  return <Button>Continue</Button>;
}
```

Per-component imports are also supported:

```tsx
import { Button } from "velune/react/button";
```

React is the supported framework today. The `velune/<framework>` namespace is
reserved for future Vue, Solid, and Svelte implementations; those entries are
not currently published.

## Components

The package publishes **48** components across foundations, layout, inputs,
navigation (including Sidebar), overlays, feedback, and data display. Browse
the full [component catalog](https://velune.dev/components),
[theme guide](https://velune.dev/docs/theme), and
[design tokens](https://velune.dev/tokens) on the documentation site.

## Agent Skill

Install the repository skill to give compatible coding agents current Velune
setup, component, theming, and composition guidance:

```bash
npx skills add kxpw/Velune
```

Refresh an existing project installation with:

```bash
npx skills update velune-react -p
```

See the [repository](https://github.com/kxpw/Velune) for source, contribution
guidance, and the security policy.
