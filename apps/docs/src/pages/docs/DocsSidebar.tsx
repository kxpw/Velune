import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { BookOpen, Component } from "lucide-react";
import { Box, Flex, Select, Text } from "velune/react";
import {
  SiteSidebar,
  siteNavLinkActiveClassName,
  siteNavLinkClassName,
  siteNavSectionLabelClassName,
} from "../../layout/site-sidebar";
import {
  docsGroups,
  docsNavigation,
  type DocsPath,
} from "./docs-navigation";

function DocsNavLink({
  item,
}: {
  item: (typeof docsNavigation)[number];
}) {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });
  const active =
    pathname === item.to ||
    (pathname === "/docs" && item.to === "/docs/getting-started");
  const Icon = item.icon;

  return (
    <Link
      to={item.to}
      className={`${siteNavLinkClassName}${
        active ? ` ${siteNavLinkActiveClassName}` : ""
      }`}
      aria-current={active ? "page" : undefined}
    >
      <Icon size={15} className="flex-none" />
      <Text as="span" size="sm" weight={active ? "medium" : "regular"}>
        {item.label}
      </Text>
    </Link>
  );
}

function DocsMobileSelect() {
  const navigate = useNavigate();
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });
  const value = pathname === "/docs" ? "/docs/getting-started" : pathname;

  return (
    <Select
      value={value}
      aria-label="Browse documentation"
      fullWidth
      onValueChange={(to) => {
        void navigate({ to: to as DocsPath });
      }}
    >
      <Select.Trigger placeholder="Browse documentation" />
      <Select.Content>
        {docsNavigation.map((item) => (
          <Select.Item key={item.to} value={item.to}>
            {item.label}
          </Select.Item>
        ))}
      </Select.Content>
    </Select>
  );
}

export function DocsSidebar() {
  return (
    <SiteSidebar
      aria-label="Documentation navigation"
      mobile={<DocsMobileSelect />}
    >
      <Flex align="center" gap="3" className="px-gs-2.5 pb-gs-5">
        <Box className="grid size-gs-8 flex-none place-items-center text-gs-text-accent">
          <BookOpen size={16} aria-hidden="true" />
        </Box>
        <Box className="min-w-gs-0">
          <Text as="p" size="sm" weight="medium">
            Documentation
          </Text>
          <Text as="p" size="xs" tone="muted">
            React library
          </Text>
        </Box>
      </Flex>

      {docsGroups.map((group) => (
        <Box as="section" key={group.label} className="mb-gs-6 last:mb-gs-0">
          <Text
            as="h2"
            size="2xs"
            weight="medium"
            tone="muted"
            family="mono"
            className={siteNavSectionLabelClassName}
          >
            {group.label}
          </Text>
          <Box display="grid" className="gap-gs-0.5">
            {docsNavigation
              .filter((item) =>
                group.paths.some((path) => path === item.to),
              )
              .map((item) => (
                <DocsNavLink key={item.to} item={item} />
              ))}
          </Box>
        </Box>
      ))}

      <Link
        to="/components"
        className="mt-gs-8 flex items-center gap-gs-3 border-t border-gs-border-default px-gs-2.5 pt-gs-5 text-gs-text-secondary no-underline hover:text-gs-text"
      >
        <Component size={15} aria-hidden="true" />
        <Text as="span" size="sm">
          Browse 48 components
        </Text>
      </Link>
    </SiteSidebar>
  );
}
