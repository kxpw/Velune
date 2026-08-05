import { Link } from "@tanstack/react-router";
import { ArrowRight, Search } from "lucide-react";
import { Box, Button, Empty, Flex, Input, Tag, Text } from "velune/react";
import {
  categories,
  componentCount,
  componentsByCategory,
} from "./component-data";
import {
  categoryDescriptions,
  categoryLabels,
  getCategoryId,
  sortComponents,
} from "./category-metadata";
import {
  componentMatchesQuery,
  useComponentFilter,
} from "../pages/components/ComponentChrome";

export function ComponentCatalogContent() {
  const { query, setQuery } = useComponentFilter();
  const groups = categories
    .map((category) => ({
      category,
      items: sortComponents(
        (componentsByCategory.get(category) ?? []).filter((item) =>
          componentMatchesQuery(item, query),
        ),
      ),
    }))
    .filter((group) => group.items.length);
  const resultCount = groups.reduce(
    (total, group) => total + group.items.length,
    0,
  );
  const filtering = Boolean(query.trim());

  return (
    <>
      <Box as="header" className="border-b border-gs-border-default pb-gs-8">
        <Text
          as="p"
          size="2xs"
          weight="medium"
          tone="muted"
          family="mono"
          className="uppercase tracking-[0.14em]"
        >
          React library / {componentCount} components
        </Text>
        <Text
          as="h1"
          weight="medium"
          className="mt-gs-3 text-gs-4xl leading-gs-tight text-balance"
        >
          Find the right primitive
        </Text>
        <Text
          as="p"
          size="md"
          tone="muted"
          className="mt-gs-4 max-w-[68ch] leading-7 text-pretty"
        >
          Browse accessible React components by task, then inspect live examples,
          source snippets, and public types.
        </Text>

        <Box className="mt-gs-6 md:hidden">
          <Input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.currentTarget.value)}
            placeholder="Filter components"
            aria-label="Filter component catalog"
            clearable
            clearLabel="Clear component filter"
            fullWidth
          >
            <Input.Prefix>
              <Search size={15} aria-hidden="true" />
            </Input.Prefix>
          </Input>
        </Box>

        <Flex align="center" justify="between" gap="4" wrap className="mt-gs-5">
          <Text size="sm" tone="muted" role="status" aria-live="polite">
            {filtering
              ? `${resultCount} matching component${resultCount === 1 ? "" : "s"}`
              : `${categories.length} categories, ordered for quick scanning.`}
          </Text>
          {filtering ? (
            <Button variant="text" size="sm" onClick={() => setQuery("")}>
              Clear filter
            </Button>
          ) : null}
        </Flex>
      </Box>

      {groups.length ? (
        <>
          {groups.map(({ category, items }) => (
            <Box
              as="section"
              key={category}
              id={getCategoryId(category)}
              className="scroll-mt-36 py-gs-10"
              aria-labelledby={`${getCategoryId(category)}-heading`}
            >
              <Flex align="end" justify="between" gap="5" wrap className="mb-gs-5">
                <Box className="max-w-[62ch]">
                  <Text
                    as="h2"
                    id={`${getCategoryId(category)}-heading`}
                    size="xl"
                    weight="medium"
                    className="text-balance"
                  >
                    {categoryLabels[category]}
                  </Text>
                  <Text as="p" size="sm" tone="muted" className="mt-gs-2 leading-6">
                    {categoryDescriptions[category]}
                  </Text>
                </Box>
                <Text as="p" size="xs" tone="muted" className="tabular-nums">
                  {items.length} {items.length === 1 ? "component" : "components"}
                </Text>
              </Flex>

              <Box className="grid border-y border-gs-border-default lg:grid-cols-2">
                {items.map((item) => (
                  <Link
                    key={item.slug}
                    to="/components/$slug"
                    params={{ slug: item.slug }}
                    className="group grid min-h-gs-20 grid-cols-[minmax(0,1fr)_auto] content-center gap-x-gs-4 border-b border-gs-border-default px-gs-3 py-gs-4 text-gs-text no-underline last:border-b-0 hover:bg-gs-action-hover lg:odd:border-r"
                  >
                    <Flex align="center" gap="2" className="min-w-gs-0">
                      <Text size="sm" weight="medium" truncate>
                        {item.name}
                      </Text>
                      {item.status ? (
                        <Tag
                          size="sm"
                          tone={item.status === "New" ? "success" : "info"}
                        >
                          {item.status}
                        </Tag>
                      ) : null}
                    </Flex>
                    <ArrowRight
                      size={15}
                      aria-hidden="true"
                      className="col-start-2 row-span-2 row-start-1 self-center text-gs-text-secondary transition-transform duration-gs-fast group-hover:translate-x-gs-1 group-hover:text-gs-text"
                    />
                    <Text
                      as="p"
                      size="xs"
                      tone="muted"
                      lines={1}
                      className="mt-gs-1 pr-gs-2 leading-5"
                    >
                      {item.description}
                    </Text>
                  </Link>
                ))}
              </Box>
            </Box>
          ))}
        </>
      ) : (
        <Box className="grid min-h-80 place-items-center">
          <Empty>
            <Empty.Title>No components found</Empty.Title>
            <Empty.Description>
              Try another name, category, or capability.
            </Empty.Description>
            <Empty.Action>
              <Button variant="secondary" onClick={() => setQuery("")}>
                Clear filter
              </Button>
            </Empty.Action>
          </Empty>
        </Box>
      )}
    </>
  );
}
