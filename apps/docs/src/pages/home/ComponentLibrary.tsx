import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Box, Button, Flex, Text } from "velune/react";
import {
  componentCount,
  componentsBySlug,
} from "../../component-docs/component-data";

const featuredSlugs = [
  "button",
  "input",
  "select",
  "dialog",
  "table",
  "tabs",
] as const;

const featuredComponents = featuredSlugs.flatMap((slug) => {
  const component = componentsBySlug.get(slug);
  return component ? [component] : [];
});

export function ComponentLibrary() {
  return (
    <Box as="section" className="bg-gs-canvas">
      <Box className="mx-auto w-full max-w-[var(--site-content-width)] px-gs-4 py-gs-12 sm:px-gs-6 lg:px-gs-8 lg:py-gs-16">
        <Flex align="end" justify="between" gap="5" wrap>
          <Box className="max-w-2xl">
            <Text as="p" size="2xs" family="mono" tone="muted">
              THE LIBRARY
            </Text>
            <Text as="h2" size="2xl" weight="medium" className="mt-gs-3 text-balance">
              Start with a component. Keep the system.
            </Text>
            <Text as="p" size="sm" tone="muted" className="mt-gs-2 leading-6 text-pretty">
              Every API follows the same state, sizing, composition, and
              accessibility conventions.
            </Text>
          </Box>
          <Flex gap="2" wrap>
            <Button variant="text" asChild>
              <Link to="/components">
                View all {componentCount} <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </Button>
            <Button variant="text" asChild>
              <Link to="/templates">View templates</Link>
            </Button>
          </Flex>
        </Flex>

        <Box className="mt-gs-8 grid border-y border-gs-border-default sm:grid-cols-2 lg:grid-cols-3">
          {featuredComponents.map((component, index) => (
            <Link
              key={component.slug}
              to="/components/$slug"
              params={{ slug: component.slug }}
              className={`group flex min-h-32 flex-col px-gs-1 py-gs-5 text-gs-text no-underline sm:px-gs-5 ${
                index > 0 ? "border-t border-gs-border-default sm:border-t-0" : ""
              } ${index % 2 ? "sm:border-l" : ""} ${
                index > 1 ? "sm:border-t lg:border-t-0" : ""
              } ${
                index % 3 ? "lg:border-l" : "lg:border-l-0"
              } lg:border-gs-border-default`}
            >
              <Flex align="center" justify="between" gap="3">
                <Text size="md" weight="medium">
                  {component.name}
                </Text>
                <ArrowRight
                  size={16}
                  className="text-gs-text-secondary transition-[color,translate] duration-gs-fast group-hover:translate-x-gs-1 group-hover:text-gs-text"
                  aria-hidden="true"
                />
              </Flex>
              <Text as="p" size="sm" tone="muted" className="mt-gs-2 leading-6 text-pretty">
                {component.description}
              </Text>
              <Text
                as="p"
                size="2xs"
                family="mono"
                tone="muted"
                className="mt-auto pt-gs-5"
              >
                {component.category.toUpperCase()}
              </Text>
            </Link>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
