import { useNavigate } from "@tanstack/react-router";
import { Box, Breadcrumb, Flex, Tag, Text } from "velune/react";
import { categoryLabels } from "./category-metadata";
import type { ComponentEntry } from "./component-data";

export function ComponentDetailHeader({ entry }: { entry: ComponentEntry }) {
  const navigate = useNavigate();

  return (
    <Box className="mb-gs-10 border-b border-gs-border-default pb-gs-8">
      <Flex align="center" justify="between" gap="3" className="mb-gs-4">
        <Breadcrumb>
          <Breadcrumb.Item
            href="/components"
            onClick={(event) => {
              if (
                event.button !== 0 ||
                event.metaKey ||
                event.ctrlKey ||
                event.shiftKey ||
                event.altKey
              ) {
                return;
              }
              event.preventDefault();
              void navigate({ to: "/components" });
            }}
          >
            Components
          </Breadcrumb.Item>
          <Breadcrumb.Item current>{entry.name}</Breadcrumb.Item>
        </Breadcrumb>
        <Text
          as="span"
          size="2xs"
          tone="muted"
          family="mono"
          className="hidden uppercase tracking-[0.14em] sm:block"
        >
          {categoryLabels[entry.category]}
        </Text>
      </Flex>
      <Flex align="center" gap="3" wrap>
        <Text
          as="h1"
          weight="medium"
          className="text-gs-4xl leading-gs-tight text-balance"
        >
          {entry.name}
        </Text>
        {entry.status ? (
          <Tag tone={entry.status === "New" ? "success" : "info"}>
            {entry.status}
          </Tag>
        ) : null}
      </Flex>
      <Text
        as="p"
        size="md"
        tone="muted"
        className="mt-gs-4 max-w-[68ch] leading-7 text-pretty"
      >
        {entry.description}
      </Text>
    </Box>
  );
}
