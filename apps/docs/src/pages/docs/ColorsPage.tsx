import { Box, Flex, Tag, Text } from "velune/react";
import { DocCallout, DocCode, DocSection, DocsShell } from "./DocsShell";

type ColorRole = {
  name: string;
  description: string;
  swatches: Array<{ label: string; token: string }>;
  utilities: string[];
};

const colorRoles: ColorRole[] = [
  {
    name: "Accent",
    description:
      "The product accent marks focus, selection, and the highest-priority action.",
    swatches: [
      { label: "Primary", token: "--color-primary" },
      { label: "Strong", token: "--color-primary-strong" },
    ],
    utilities: ["bg-gs-primary", "text-gs-text-accent", "border-gs-focus"],
  },
  {
    name: "Surfaces",
    description:
      "Canvas and layered surfaces establish depth through lightness instead of decorative color.",
    swatches: [
      { label: "Canvas", token: "--color-canvas" },
      { label: "Surface", token: "--color-surface" },
      { label: "Raised", token: "--color-surface-raised" },
      { label: "Mist", token: "--color-surface-mist" },
    ],
    utilities: [
      "bg-gs-canvas",
      "bg-gs-surface",
      "bg-gs-surface-raised",
      "bg-gs-surface-mist",
    ],
  },
  {
    name: "Foreground",
    description:
      "Primary, secondary, and accent text roles adapt to the active theme and surface.",
    swatches: [
      { label: "Primary", token: "--color-text-primary" },
      { label: "Secondary", token: "--color-text-secondary" },
      { label: "Accent", token: "--color-text-accent" },
    ],
    utilities: [
      "text-gs-text",
      "text-gs-text-secondary",
      "text-gs-text-accent",
    ],
  },
  {
    name: "Status",
    description:
      "Status colors communicate outcomes and risk. Pair them with text or an icon, never color alone.",
    swatches: [
      { label: "Success", token: "--color-success" },
      { label: "Warning", token: "--color-warning" },
      { label: "Error", token: "--color-error" },
      { label: "Info", token: "--color-info" },
    ],
    utilities: [
      "text-gs-success",
      "text-gs-warning",
      "text-gs-error",
      "text-gs-info",
    ],
  },
  {
    name: "Borders",
    description:
      "Quiet boundaries structure content while focus borders remain distinct and accessible.",
    swatches: [
      { label: "Default", token: "--color-border-default" },
      { label: "Strong", token: "--color-border-strong" },
      { label: "Focus", token: "--color-border-focus" },
    ],
    utilities: [
      "border-gs-border-default",
      "border-gs-border-strong",
      "border-gs-border-focus",
    ],
  },
];

function ColorRoleSection({ role }: { role: ColorRole }) {
  return (
    <DocSection title={role.name} description={role.description}>
      <Box
        display="grid"
        className="grid-cols-1 gap-x-gs-3 gap-y-gs-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        {role.swatches.map((swatch) => (
          <Box key={swatch.token} className="min-w-gs-0">
            <Box
              role="img"
              aria-label={`${swatch.label} color using ${swatch.token}`}
              className="h-gs-16 rounded-gs-xs border border-gs-border-default"
              style={{ background: `var(${swatch.token})` }}
            />
            <Text as="p" size="sm" weight="medium" className="mt-gs-2">
              {swatch.label}
            </Text>
            <Text
              as="code"
              family="mono"
              size="2xs"
              tone="muted"
              className="mt-gs-1 block whitespace-nowrap"
            >
              {swatch.token}
            </Text>
          </Box>
        ))}
      </Box>
      <Flex align="center" gap="2" wrap className="mt-gs-5 border-t border-gs-border-default pt-gs-4">
        <Text as="span" size="xs" tone="muted">
          Utilities
        </Text>
        {role.utilities.map((utility) => (
          <Tag key={utility} size="sm" tone="muted">
            {utility}
          </Tag>
        ))}
      </Flex>
    </DocSection>
  );
}

export function ColorsPage() {
  return (
    <DocsShell
      title="Semantic color"
      description="Use stable color roles instead of palette values so components remain legible across light, dark, and high-contrast themes."
      previous="/docs/quick-start"
      next="/docs/theme"
      toc={[
        "Accent",
        "Surfaces",
        "Foreground",
        "Status",
        "Borders",
        "Use colors",
        "Customize color",
      ]}
    >
      <DocCallout>
        Prefer component tones and semantic utilities in product code. CSS
        variables are the customization contract for themes.
      </DocCallout>

      <Box className="mt-gs-12">
        {colorRoles.map((role) => (
          <ColorRoleSection key={role.name} role={role} />
        ))}
      </Box>

      <DocSection
        title="Use colors"
        description="Semantic utilities make the property and its intent visible at the call site."
      >
        <DocCode
          code={`<Box className="border border-gs-border-default bg-gs-surface p-gs-4">
  <Text className="text-gs-text">Primary content</Text>
  <Text className="text-gs-text-secondary">Supporting content</Text>
  <Button>Continue</Button>
</Box>`}
        />
      </DocSection>

      <DocSection
        title="Customize color"
        description="Override public semantic variables at an application scope. Component variables continue to derive from them."
      >
        <DocCode
          language="css"
          label="theme.css"
          code={`.product-theme {
  --color-primary: #8f633e;
  --color-primary-strong: #79502f;
  --color-surface: #fffdf8;
  --color-text-primary: #302c26;
}`}
        />
      </DocSection>
    </DocsShell>
  );
}
