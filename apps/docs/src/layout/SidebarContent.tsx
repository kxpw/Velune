import { Link, useRouterState } from "@tanstack/react-router";
import { Box, Text } from "velune/react";
import { componentCount } from "../component-docs/component-data";
import { SiteBrand } from "./SiteBrand";
import { siteNavigation, type GlobalPath } from "./site-navigation";
import { siteNavLinkActiveClassName, siteNavLinkClassName } from "./site-sidebar";

function SideLink({
  item,
  onClick,
}: {
  item: (typeof siteNavigation.global)[number];
  onClick?: (() => void) | undefined;
}) {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });
  const active = item.match(pathname);
  const Icon = item.icon;

  return (
    <Link
      to={item.to as GlobalPath}
      onClick={onClick}
      className={`${siteNavLinkClassName}${active ? ` ${siteNavLinkActiveClassName}` : ""}`}
      aria-current={active ? "page" : undefined}
    >
      <Icon size={16} className="flex-none" />
      {item.label}
      {item.to === "/components" ? (
        <Text size="xs" tone="muted" className="ml-auto">
          {componentCount}
        </Text>
      ) : null}
    </Link>
  );
}

export function SidebarContent({
  onNavigate,
  showLogo = true,
}: {
  onNavigate?: () => void;
  showLogo?: boolean;
}) {
  return (
    <>
      {showLogo ? (
        <Box className="px-gs-5 py-gs-5">
          <SiteBrand onNavigate={onNavigate} />
        </Box>
      ) : null}
      <Box
        as="nav"
        className="flex-1 overflow-y-auto px-gs-3 pb-gs-6"
        aria-label="Main navigation"
      >
        <Box display="grid" className="mb-gs-5 gap-gs-1">
          {siteNavigation.global.map((item) => (
            <SideLink key={item.to} item={item} onClick={onNavigate} />
          ))}
        </Box>
      </Box>
    </>
  );
}
