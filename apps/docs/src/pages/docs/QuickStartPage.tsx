import { Box, Button, Flex, Tabs, Text } from "velune/react";
import { DocCallout, DocCode, DocSection, DocsShell } from "./DocsShell";

const installCommands = {
  pnpm: "pnpm add velune@beta",
  npm: "npm install velune@beta",
  yarn: "yarn add velune@beta",
  bun: "bun add velune@beta",
} as const;

export function QuickStartPage() {
  return (
    <DocsShell
      title="Quick Start"
      description="Install Velune, register its Tailwind sources, and render your first component in a few minutes."
      previous="/docs/getting-started"
      next="/docs/colors"
      toc={[
        "Requirements",
        "Install Velune",
        "Import styles",
        "Add the theme provider",
        "Use components",
      ]}
    >
      <DocSection title="Requirements">
        <Box className="border-y border-gs-border-default">
          {[
            ["React", "18 or newer"],
            ["Tailwind CSS", "Version 4"],
            ["Browser", "Modern evergreen browsers"],
          ].map(([name, value]) => (
            <Flex
              key={name}
              align="center"
              justify="between"
              gap="4"
              className="min-h-gs-12 border-b border-gs-border-default last:border-b-0"
            >
              <Text size="sm" weight="medium">
                {name}
              </Text>
              <Text size="sm" tone="muted">
                {value}
              </Text>
            </Flex>
          ))}
        </Box>
      </DocSection>

      <DocSection title="Install Velune">
        <Tabs defaultValue="pnpm">
          <Tabs.List aria-label="Package manager">
            {Object.keys(installCommands).map((manager) => (
              <Tabs.Trigger key={manager} value={manager}>
                {manager}
              </Tabs.Trigger>
            ))}
          </Tabs.List>
          {Object.entries(installCommands).map(([manager, command]) => (
            <Tabs.Content key={manager} value={manager}>
              <DocCode code={command} language="bash" label="Terminal" />
            </Tabs.Content>
          ))}
        </Tabs>
      </DocSection>

      <DocSection
        title="Import styles"
        description="Add these imports to the global CSS entry loaded by your application."
      >
        <DocCode
          language="css"
          label="src/index.css"
          code={`@import "tailwindcss";
@import "velune/react/theme/tokens.css";
@import "velune/react/theme/base.css";
@import "velune/react/tailwind.css";`}
        />
        <Box className="mt-gs-4">
          <DocCallout>
            Import order matters: Tailwind must be loaded before Velune tokens
            and utility registration. Velune registers its packaged React
            components as a Tailwind source automatically.
          </DocCallout>
        </Box>
      </DocSection>

      <DocSection
        title="Add the theme provider"
        description="Use one provider when the application switches themes or customizes semantic tokens."
      >
        <DocCode
          code={`import { ThemeProvider } from "velune/react";
import "./index.css";

export function App() {
  return (
    <ThemeProvider theme="system">
      <Routes />
    </ThemeProvider>
  );
}`}
        />
      </DocSection>

      <DocSection title="Use components">
        <DocCode
          code={`import { Button, Stack } from "velune/react";

export function SaveActions() {
  return (
    <Stack gap="3" direction="row">
      <Button>Save changes</Button>
      <Button variant="secondary" tone="danger">
        Discard
      </Button>
      <Button variant="ghost">Open settings</Button>
    </Stack>
  );
}`}
        />
        <Flex
          align="center"
          justify="center"
          gap="3"
          wrap
          className="mt-gs-4 min-h-28 rounded-gs-sm bg-gs-surface-mist px-gs-4"
        >
          <Button>Save changes</Button>
          <Button variant="secondary" tone="danger">
            Discard
          </Button>
          <Button variant="ghost">Open settings</Button>
        </Flex>
        <Box className="mt-gs-4">
          <DocCallout>
            Prefer compound slots, numeric spacing props like{" "}
            <Text as="code" family="mono" size="sm">
              gap=&quot;4&quot;
            </Text>
            , and semantic intents such as{" "}
            <Text as="code" family="mono" size="sm">
              tone=&quot;danger&quot;
            </Text>
            . See Form for Standard Schema validation, Select/Combobox for Empty
            vs NoMatches, and Button for asChild plus buttonClasses().
          </DocCallout>
        </Box>
      </DocSection>
    </DocsShell>
  );
}
