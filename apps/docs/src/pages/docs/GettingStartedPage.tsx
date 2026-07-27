import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Alert, Badge, Box, Button, Flex, Tag, Text } from "velune/react";
import { DocCallout, DocSection, DocsShell } from "./DocsShell";

const principles = [
  [
    "Accessible behavior",
    "Keyboard interaction, focus management, and screen-reader semantics are built into stateful components.",
  ],
  [
    "Semantic styling",
    "Tailwind utilities map to stable design roles such as surface, text, border, status, and focus.",
  ],
  [
    "Composable APIs",
    "Compound components expose meaningful structure without requiring application code to rebuild behavior.",
  ],
  [
    "Typed contracts",
    "Public props and state models are exported from one framework entry point with full TypeScript support.",
  ],
];

const startPaths = [
  {
    title: "Quick Start",
    description: "Install Velune, load theme CSS, and render your first component.",
    to: "/docs/quick-start" as const,
  },
  {
    title: "Colors",
    description: "Learn the semantic color roles every component consumes.",
    to: "/docs/colors" as const,
  },
  {
    title: "Theme",
    description: "Wire ThemeProvider, ThemeToggle, and brand-derived palettes.",
    to: "/docs/theme" as const,
  },
];

export function GettingStartedPage() {
  return (
    <DocsShell
      title="Getting Started"
      description="Velune is a typed React component system for accessible product interfaces, built around Tailwind CSS v4 and semantic design tokens."
      next="/docs/quick-start"
      toc={[
        "Why Velune?",
        "Composition over reinvention",
        "Where to go next",
        "Current scope",
      ]}
    >
      <DocSection title="Why Velune?">
        <Box display="grid" className="gap-gs-3 sm:grid-cols-2">
          {principles.map(([title, description]) => (
            <Box
              key={title}
              className="rounded-gs-sm bg-gs-surface-mist p-gs-5"
            >
              <Text as="h3" size="sm" weight="medium">
                {title}
              </Text>
              <Text as="p" size="sm" tone="muted" className="mt-gs-2 leading-6">
                {description}
              </Text>
            </Box>
          ))}
        </Box>
      </DocSection>

      <DocSection
        title="Composition over reinvention"
        description="Ship product UI from shared primitives—typography, status, feedback, and actions—instead of rebuilding the same patterns in every app."
      >
        <Box className="rounded-gs-sm bg-gs-surface-mist p-gs-4 sm:p-gs-5">
          <Flex align="start" justify="between" gap="4" wrap>
            <Box className="min-w-gs-0 max-w-xl">
              <Text
                as="p"
                size="2xs"
                weight="medium"
                tone="muted"
                family="mono"
                className="uppercase tracking-[0.14em]"
              >
                Release review
              </Text>
              <Text
                as="h3"
                size="lg"
                weight="medium"
                className="mt-gs-2 tracking-tight"
              >
                Design system updates
              </Text>
              <Text as="p" size="sm" tone="muted" className="mt-gs-2 leading-6">
                Tokens, themes, and compound components stay in one package so
                product surfaces stay consistent as the library evolves.
              </Text>
            </Box>
            <Flex gap="2" wrap align="center">
              <Flex align="center" gap="2">
                <Text as="span" size="sm" tone="muted">
                  Open PRs
                </Text>
                <Badge count={12} tone="info" />
              </Flex>
              <Tag size="sm" tone="success">
                Stable
              </Tag>
              <Tag size="sm" tone="primary">
                React
              </Tag>
            </Flex>
          </Flex>

          <Box className="mt-gs-5">
            <Alert tone="info">
              <Alert.Title>Semantic tokens stay in sync</Alert.Title>
              <Alert.Description>
                Surfaces, text, borders, and status roles update together across
                light, dark, and high-contrast themes.
              </Alert.Description>
            </Alert>
          </Box>

          <Flex gap="3" wrap className="mt-gs-5">
            <Button asChild>
              <Link to="/docs/quick-start">Start with Quick Start</Link>
            </Button>
            <Button asChild variant="secondary">
              <Link to="/components">Browse components</Link>
            </Button>
          </Flex>
        </Box>
      </DocSection>

      <DocSection
        title="Where to go next"
        description="Follow the docs path that matches what you need right now."
      >
        <Box display="grid" className="gap-gs-3">
          {startPaths.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="flex items-start justify-between gap-gs-4 rounded-gs-sm bg-gs-surface-mist p-gs-4 text-gs-text no-underline transition-colors hover:bg-gs-action-hover hover:text-gs-text-accent"
            >
              <Box className="min-w-gs-0">
                <Text as="span" size="sm" weight="medium">
                  {item.title}
                </Text>
                <Text as="p" size="sm" tone="muted" className="mt-gs-1 leading-6">
                  {item.description}
                </Text>
              </Box>
              <ArrowRight
                size={16}
                className="mt-gs-1 flex-none text-gs-text-secondary"
                aria-hidden="true"
              />
            </Link>
          ))}
        </Box>
      </DocSection>

      <DocSection title="Current scope">
        <DocCallout>
          The stable framework entry is{" "}
          <Text as="code" family="mono" size="sm">
            velune/react
          </Text>
          . Vue, Solid, and Svelte entry points are planned but must not be
          generated or documented as available APIs yet.
        </DocCallout>
      </DocSection>
    </DocsShell>
  );
}
