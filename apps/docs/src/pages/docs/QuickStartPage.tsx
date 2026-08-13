import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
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
      title="Install and render"
      description="Add Velune to a React application, load the native stylesheet, and render your first component."
      previous="/docs/getting-started"
      next="/docs/colors"
      toc={[
        "Before you start",
        "Install the package",
        "Load native CSS",
        "Add theme state",
        "Render components",
      ]}
    >
      <DocSection title="Before you start">
        <Box className="border-y border-gs-border-default sm:grid sm:grid-cols-2">
          {[
            ["React", "18 or newer"],
            ["Browser", "Modern evergreen browsers"],
          ].map(([name, value]) => (
            <Flex
              key={name}
              align="center"
              justify="between"
              gap="4"
              className="min-h-gs-12 border-b border-gs-border-default last:border-b-0 sm:border-b-0 sm:first:border-r sm:first:pr-gs-6 sm:last:pl-gs-6"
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

      <DocSection
        title="Install the package"
        description="Use the package manager already configured in your project."
      >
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
        title="Load native CSS"
        description="Import the complete stylesheet once from your application's global CSS entry."
      >
        <DocCode
          language="css"
          label="src/index.css"
          code={'@import "velune/react/theme.css";'}
        />
        <Box className="mt-gs-4">
          <DocCallout>
            This import includes reset, design tokens, foundations, and all
            component styles. Tailwind is not required.
          </DocCallout>
        </Box>
      </DocSection>

      <DocSection
        title="Add theme state"
        description="ThemeProvider is optional for a static theme and recommended when the application switches modes or generates brand tokens."
      >
        <DocCode
          label="src/App.tsx"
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

      <DocSection
        title="Render components"
        description="Import components from the React entry and compose their public slots."
      >
        <DocCode
          label="src/SaveActions.tsx"
          code={`import { Button, Flex } from "velune/react";

export function SaveActions() {
  return (
    <Flex gap="3" wrap>
      <Button>Save changes</Button>
      <Button variant="secondary" tone="danger">
        Discard
      </Button>
      <Button variant="ghost">Open settings</Button>
    </Flex>
  );
}`}
        />
        <Flex
          align="center"
          justify="between"
          gap="4"
          wrap
          className="mt-gs-4 border-y border-gs-border-default py-gs-5"
        >
          <Flex align="center" gap="2">
            <Check size={16} aria-hidden="true" className="text-gs-success" />
            <Text size="sm" weight="medium">
              Ready to build
            </Text>
          </Flex>
          <Flex gap="2" wrap>
            <Button size="sm">Save changes</Button>
            <Button size="sm" variant="secondary" tone="danger">
              Discard
            </Button>
            <Button size="sm" variant="ghost">
              Open settings
            </Button>
          </Flex>
        </Flex>
        <Link
          to="/components"
          className="mt-gs-5 inline-flex min-h-gs-10 items-center gap-gs-2 text-gs-sm font-gs-medium text-gs-text-accent underline-offset-4 hover:underline"
        >
          Browse component APIs
          <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </DocSection>
    </DocsShell>
  );
}
