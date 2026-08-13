import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Blocks,
  Bot,
  CheckCircle2,
  Paintbrush,
  Rocket,
} from "lucide-react";
import { Box, Button, Flex, Text } from "velune/react";
import { DocCallout, DocCode, DocSection, DocsShell } from "./DocsShell";

const principles = [
  {
    title: "Behavior included",
    description:
      "Keyboard interaction, focus management, and screen-reader semantics ship with stateful components.",
  },
  {
    title: "Native CSS by default",
    description:
      "One stylesheet provides tokens, reset, foundations, and component styles. No utility framework is required.",
  },
  {
    title: "Composition stays visible",
    description:
      "Compound APIs expose meaningful structure instead of hiding product markup behind configuration objects.",
  },
  {
    title: "Types follow the runtime",
    description:
      "Public props, state models, and theme utilities are exported from the same React package.",
  },
];

const paths = [
  {
    title: "Install Velune",
    description: "Add the package, import native CSS, and render a component.",
    to: "/docs/quick-start" as const,
    icon: Rocket,
  },
  {
    title: "Browse components",
    description: "Compare all 48 components and inspect their public APIs.",
    to: "/components" as const,
    icon: Blocks,
  },
  {
    title: "Build a theme",
    description: "Generate a brand palette and preview it against real UI.",
    to: "/themes" as const,
    icon: Paintbrush,
  },
  {
    title: "Equip your agent",
    description: "Install the Velune skill for source-aware implementation guidance.",
    to: "/docs/agent-skills" as const,
    icon: Bot,
  },
];

export function GettingStartedPage() {
  return (
    <DocsShell
      title="Build with Velune"
      description="A typed React component library for accessible product interfaces, styled with native CSS and a semantic token contract."
      next="/docs/quick-start"
      toc={["Start here", "What you get", "Choose a path", "Package scope"]}
    >
      <DocSection
        title="Start here"
        description="The default setup is deliberately small: install one package and load one stylesheet."
      >
        <Box display="grid" className="gap-gs-4 lg:grid-cols-2">
          <DocCode code="pnpm add velune@beta" language="bash" label="Terminal" />
          <DocCode
            code={'@import "velune/react/theme.css";'}
            language="css"
            label="src/index.css"
          />
        </Box>
        <Flex gap="3" wrap className="mt-gs-5">
          <Button asChild>
            <Link to="/docs/quick-start">Follow Quick Start</Link>
          </Button>
          <Button asChild variant="secondary">
            <Link to="/components">View components</Link>
          </Button>
        </Flex>
      </DocSection>

      <DocSection
        title="What you get"
        description="Velune keeps behavior, styling, and API contracts together so product teams do not solve the same problems repeatedly."
      >
        <Box className="border-y border-gs-border-default sm:grid sm:grid-cols-2">
          {principles.map((item, index) => (
            <Flex
              key={item.title}
              align="start"
              gap="3"
              className={`border-b border-gs-border-default py-gs-5 last:border-b-0 sm:last:border-b-0 ${
                index % 2 === 0 ? "sm:pr-gs-6" : "sm:pl-gs-6"
              } ${index >= 2 ? "sm:border-b-0" : ""}`}
            >
              <CheckCircle2
                size={17}
                aria-hidden="true"
                className="mt-gs-0.5 flex-none text-gs-success"
              />
              <Box>
                <Text as="h3" size="sm" weight="medium">
                  {item.title}
                </Text>
                <Text as="p" size="sm" tone="muted" className="mt-gs-1 leading-6">
                  {item.description}
                </Text>
              </Box>
            </Flex>
          ))}
        </Box>
      </DocSection>

      <DocSection
        title="Choose a path"
        description="Go directly to the task you need to complete."
      >
        <Box className="border-y border-gs-border-default">
          {paths.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className="group flex min-h-gs-20 items-center gap-gs-4 border-b border-gs-border-default py-gs-4 text-gs-text no-underline last:border-b-0 hover:text-gs-text-accent"
              >
                <Box className="grid size-gs-9 flex-none place-items-center rounded-gs-xs bg-gs-surface-mist text-gs-text-secondary group-hover:text-gs-text-accent">
                  <Icon size={17} aria-hidden="true" />
                </Box>
                <Box className="min-w-gs-0 flex-1">
                  <Text as="span" size="sm" weight="medium">
                    {item.title}
                  </Text>
                  <Text as="p" size="sm" tone="muted" className="mt-gs-1 leading-6">
                    {item.description}
                  </Text>
                </Box>
                <ArrowRight
                  size={16}
                  aria-hidden="true"
                  className="flex-none text-gs-text-secondary transition-transform duration-gs-fast group-hover:translate-x-gs-1"
                />
              </Link>
            );
          })}
        </Box>
      </DocSection>

      <DocSection title="Package scope">
        <DocCallout>
          The supported framework entry is{" "}
          <Text as="code" family="mono" size="sm">
            velune/react
          </Text>
          . Vue, Solid, and Svelte entry points are planned and are not available
          APIs.
        </DocCallout>
      </DocSection>
    </DocsShell>
  );
}
