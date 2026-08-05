import { useMemo } from "react";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { Blocks, Search } from "lucide-react";
import { Box, Flex, Input, Select, Text } from "velune/react";
import {
  categories,
  componentCount,
  componentSelectGroups,
  componentsByCategory,
} from "../../component-docs/component-data";
import {
  categoryLabels,
  getCategoryId,
  sortComponents,
} from "../../component-docs/category-metadata";
import {
  SiteSidebar,
  siteNavLinkActiveClassName,
  siteNavLinkClassName,
  siteNavSectionLabelClassName,
} from "../../layout/site-sidebar";
import {
  componentMatchesQuery,
  type ComponentFilterValue,
} from "./component-filter-context";

export function ComponentNavigation({
  query,
  setQuery,
}: ComponentFilterValue) {
  const navigate = useNavigate();
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });
  const selectedSlug = pathname.startsWith("/components/")
    ? pathname.slice("/components/".length)
    : "index";
  const isCatalog = selectedSlug === "index";
  const options = componentSelectGroups.map((group) => ({
    label: categoryLabels[group.category],
    options: group.options,
  }));
  const filteredByCategory = useMemo(
    () =>
      categories.map((category) => ({
        category,
        items: sortComponents(
          (componentsByCategory.get(category) ?? []).filter((item) =>
            componentMatchesQuery(item, query),
          ),
        ),
      })),
    [query],
  );
  const resultCount = filteredByCategory.reduce(
    (total, group) => total + group.items.length,
    0,
  );

  return (
    <SiteSidebar
      aria-label="Component library"
      mobile={
        <Select
          value={selectedSlug}
          aria-label="Browse components"
          searchable
          fullWidth
          onValueChange={(slug) => {
            if (slug === "index") {
              void navigate({ to: "/components" });
              return;
            }
            void navigate({
              to: "/components/$slug",
              params: { slug },
            });
          }}
        >
          <Select.Trigger placeholder="Browse components" />
          <Select.Content>
            <Select.Item value="index">All components</Select.Item>
            {options.map((group) => (
              <Select.Group key={group.label}>
                <Select.GroupLabel>{group.label}</Select.GroupLabel>
                {group.options.map((option) => (
                  <Select.Item key={option.value} value={option.value}>
                    {option.label}
                  </Select.Item>
                ))}
              </Select.Group>
            ))}
          </Select.Content>
        </Select>
      }
    >
      <Flex align="center" gap="3" className="px-gs-2.5 pb-gs-5">
        <Box className="grid size-gs-8 flex-none place-items-center rounded-gs-xs bg-gs-surface-mist text-gs-text-accent">
          <Blocks size={16} aria-hidden="true" />
        </Box>
        <Box className="min-w-gs-0">
          <Text as="p" size="sm" weight="medium">
            Components
          </Text>
          <Text as="p" size="xs" tone="muted">
            {componentCount} React primitives
          </Text>
        </Box>
      </Flex>

      <Input
        type="search"
        value={query}
        onChange={(event) => setQuery(event.currentTarget.value)}
        placeholder="Filter components"
        aria-label="Filter components"
        clearable
        clearLabel="Clear component filter"
        fullWidth
      >
        <Input.Prefix>
          <Search size={15} aria-hidden="true" />
        </Input.Prefix>
      </Input>

      <Text
        as="p"
        size="2xs"
        tone="muted"
        className="mt-gs-2 min-h-gs-4 px-gs-2.5 leading-5"
        role={isCatalog ? undefined : "status"}
        aria-live={isCatalog ? undefined : "polite"}
      >
        {query.trim()
          ? `${resultCount} component${resultCount === 1 ? "" : "s"} found`
          : "Search names, categories, or capabilities"}
      </Text>

      <Link
        to="/components"
        activeOptions={{ exact: true }}
        className={`mt-gs-4 ${siteNavLinkClassName}`}
        activeProps={{
          className: siteNavLinkActiveClassName,
          "aria-current": "page",
        }}
      >
        <Blocks size={15} aria-hidden="true" />
        <Text size="sm" className="min-w-gs-0 flex-1">
          All components
        </Text>
        <Text as="span" size="xs" tone="muted" className="tabular-nums">
          {resultCount}
        </Text>
      </Link>

      <Box className="mt-gs-6">
        <Text
          as="p"
          size="2xs"
          weight="medium"
          tone="muted"
          family="mono"
          className={siteNavSectionLabelClassName}
        >
          {isCatalog ? "Categories" : "Component index"}
        </Text>

        {isCatalog ? (
          <Box display="grid" className="gap-gs-0.5">
            {filteredByCategory.map(({ category, items }) =>
              items.length ? (
                <a
                  key={category}
                  href={`#${getCategoryId(category)}`}
                  className={siteNavLinkClassName}
                >
                  <Text size="sm" className="min-w-gs-0 flex-1">
                    {categoryLabels[category]}
                  </Text>
                  <Text as="span" size="xs" tone="muted" className="tabular-nums">
                    {items.length}
                  </Text>
                </a>
              ) : null,
            )}
          </Box>
        ) : (
          <Box>
            {filteredByCategory.map(({ category, items }) =>
              items.length ? (
                <Box as="section" key={category} className="mb-gs-5">
                  <Text
                    as="p"
                    size="2xs"
                    weight="medium"
                    tone="muted"
                    family="mono"
                    className={siteNavSectionLabelClassName}
                  >
                    {categoryLabels[category]}
                  </Text>
                  <Box display="grid" className="gap-gs-0.5">
                    {items.map((item) => (
                      <Link
                        key={item.slug}
                        to="/components/$slug"
                        params={{ slug: item.slug }}
                        className={siteNavLinkClassName}
                        activeProps={{
                          className: siteNavLinkActiveClassName,
                          "aria-current": "page",
                        }}
                      >
                        <Text size="sm" truncate className="min-w-gs-0 flex-1">
                          {item.name}
                        </Text>
                      </Link>
                    ))}
                  </Box>
                </Box>
              ) : null,
            )}
          </Box>
        )}

        {query.trim() && resultCount === 0 ? (
          <Box className="px-gs-2.5 py-gs-4">
            <Text as="p" size="sm" weight="medium">
              No components found
            </Text>
            <Text as="p" size="xs" tone="muted" className="mt-gs-1 leading-5">
              Try a component name or capability.
            </Text>
          </Box>
        ) : null}
      </Box>
    </SiteSidebar>
  );
}
