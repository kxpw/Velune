import { Link } from "@tanstack/react-router";
import { ArrowRight, Code2 } from "lucide-react";
import { Box, Button, Flex, Text } from "velune/react";
import { CopyButton } from "../../shared/CodePanel";
import { ProductCanvas } from "./ProductCanvas";

const installCommand = "pnpm add velune@beta";

export function HomeHero() {
  return (
    <Box as="section" className="bg-gs-canvas">
      <Box className="mx-auto flex w-full max-w-[var(--site-content-width)] flex-col px-gs-4 pt-gs-10 sm:px-gs-6 sm:pt-gs-12 lg:px-gs-8">
        <Box className="max-w-4xl">
          <Text as="h1" weight="medium" className="text-gs-4xl leading-gs-tight text-balance">
            Velune
          </Text>
          <Text
            as="p"
            size="lg"
            tone="muted"
            className="mt-gs-3 max-w-2xl leading-7 text-pretty"
          >
            A precise component system for teams building software that has
            real work to do.
          </Text>
          <Flex align="center" gap="3" wrap className="mt-gs-6">
            <Button asChild>
              <Link to="/docs/getting-started">
                Get started <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </Button>
            <Button variant="secondary" asChild>
              <Link to="/components">Browse components</Link>
            </Button>
            <Flex
              align="center"
              gap="2"
              className="min-h-gs-9 min-w-gs-0 max-w-full bg-gs-surface-mist pr-gs-1 pl-gs-3"
            >
              <Code2
                size={14}
                className="shrink-0 text-gs-text-secondary"
                aria-hidden="true"
              />
              <Text as="code" size="xs" family="mono" truncate>
                {installCommand}
              </Text>
              <CopyButton
                value={installCommand}
                label="Copy install command"
                copiedLabel="Install command copied"
              />
            </Flex>
          </Flex>
        </Box>

        <Box className="mt-gs-6 flex-1">
          <ProductCanvas />
        </Box>
      </Box>
    </Box>
  );
}
