import { Box, Flex, Tag, Text } from "velune/react";
import {
  DocCallout,
  DocCode,
  DocSection,
  DocsShell,
  sectionSlug,
} from "./DocsShell";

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
      "The single product accent for focus, selection, and the most important action.",
    swatches: [
      { label: "Primary", token: "--color-primary" },
      { label: "Strong", token: "--color-primary-strong" },
    ],
    utilities: ["bg-gs-primary", "text-gs-text-accent", "border-gs-focus"],
  },
  {
    name: "Surfaces",
    description:
      "Canvas and layered surfaces establish hierarchy through lightness rather than decorative color.",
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
      "Primary, secondary, and accent text roles adapt to the active theme and background.",
    swatches: [
      { label: "Primary", token: "--color-text-primary" },
      { label: "Secondary", token: "--color-text-secondary" },
      { label: "Accent", token: "--color-text-accent" },
    ],
    utilities: ["text-gs-text", "text-gs-text-secondary", "text-gs-text-accent"],
  },
  {
    name: "Status",
    description:
      "Reserved semantic colors communicate outcomes and risk without replacing text labels.",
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
      "Quiet boundaries structure content; focus borders remain visually distinct and accessible.",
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

function ColorRoleRow({ role }: { role: ColorRole }) {
  return (
    <Box
      as="section"
      id={sectionSlug(role.name)}
      className="scroll-mt-24 rounded-gs-sm bg-gs-surface-mist p-gs-5"
    >
      <Box display="grid" className="gap-gs-5 md:grid-cols-[180px_minmax(0,1fr)]">
        <Box>
          <Text as="h2" size="md" weight="medium" className="tracking-tight">
            {role.name}
          </Text>
          <Text as="p" size="sm" tone="muted" className="mt-gs-2 leading-6">
            {role.description}
          </Text>
        </Box>
        <Box className="min-w-gs-0">
          <Box display="grid" className="grid-cols-2 gap-gs-2 sm:grid-cols-4">
            {role.swatches.map((swatch) => (
              <Box key={swatch.token} className="min-w-gs-0">
                <Box
                  className="h-gs-16 rounded-gs-xs border border-gs-border-default"
                  style={{ background: `var(${swatch.token})` }}
                />
                <Text as="p" size="xs" weight="medium" className="mt-gs-2">
                  {swatch.label}
                </Text>
                <Text
                  as="code"
                  family="mono"
                  size="2xs"
                  tone="muted"
                  className="mt-gs-1 block truncate"
                >
                  {swatch.token}
                </Text>
              </Box>
            ))}
          </Box>
          <Flex gap="2" wrap className="mt-gs-4">
            {role.utilities.map((utility) => (
              <Tag key={utility} size="sm" tone="muted">
                {utility}
              </Tag>
            ))}
          </Flex>
        </Box>
      </Box>
    </Box>
  );
}

export function ColorsPage() {
  return (
    <DocsShell
      title="Colors"
      description="Velune colors express semantic intent. Components consume a compact set of roles that remain stable across light, dark, and high-contrast themes."
      previous="/docs/quick-start"
      next="/docs/theme"
      toc={[
        "Accent",
        "Surfaces",
        "Foreground",
        "Status",
        "Borders",
        "Use colors",
        "Customize a theme",
      ]}
    >
      <DocCallout>
        Prefer semantic utilities and component tones. Raw CSS variables are the
        customization contract, not the default authoring syntax inside React
        components.
      </DocCallout>

      <Box display="grid" className="mt-gs-10 gap-gs-3">
        {colorRoles.map((role) => (
          <ColorRoleRow key={role.name} role={role} />
        ))}
      </Box>

      <DocSection
        title="Use colors"
        description="Utilities keep property and semantic intent visible without repeating token names."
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
        title="Customize a theme"
        description="Override public semantic variables at an application scope; component variables continue to derive from them."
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
