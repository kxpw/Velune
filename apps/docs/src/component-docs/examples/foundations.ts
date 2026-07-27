import type { ExampleSpec } from "./types";

export const foundationsExampleSpecs: Record<string, ExampleSpec[]> = {
  icon: [
    {
      id: "labeled",
      title: "Labeled icon",
      description: "Use a label whenever an icon carries meaning by itself.",
      body: `<Icon label="Completed"><Check /></Icon>`,
      externalImports: 'import { Check } from "lucide-react";',
    },
  ],
  kbd: [
    {
      id: "shortcut",
      title: "Keyboard shortcut",
      description: "Show a compact command hint next to its action.",
      body: `<span>Open search <Kbd>Ctrl K</Kbd></span>`,
    },
  ],
  text: [
    {
      id: "hierarchy",
      title: "Type hierarchy",
      description: "Express semantic hierarchy with the shared type scale.",
      body: `<Text as="h2" size="2xl" weight="medium">Heading</Text>
<Text as="p">Readable body copy.</Text>
<Text as="p" size="sm" tone="muted">Supporting information.</Text>`,
    },
    {
      id: "tones",
      title: "Semantic tones",
      description: "Communicate meaning while preserving theme contrast.",
      body: `<Text tone="default">Default</Text>
<Text tone="muted">Muted</Text>
<Text tone="accent">Accent</Text>
<Text tone="success">Success</Text>
<Text tone="warning">Warning</Text>
<Text tone="error">Error</Text>`,
    },
  ],
};
