import { Link, useRouterState } from "@tanstack/react-router";
import { Flex } from "velune/react";
import { siteNavigation, type GlobalPath } from "./site-navigation";

export function PrimaryNavigation() {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });

  return (
    <Flex
      as="nav"
      align="center"
      gap="1"
      className="hidden lg:flex"
      aria-label="Primary navigation"
    >
      {siteNavigation.global.map((item) => {
        if (!("topLabel" in item)) return null;
        const active = item.match(pathname);
        return (
          <Link
            key={item.to}
            to={item.to as GlobalPath}
            aria-current={active ? "page" : undefined}
            className={`inline-flex h-gs-8 items-center rounded-gs-xs px-gs-2.5 text-gs-sm leading-gs-small no-underline transition-colors duration-gs-fast ease-gs-standard ${
              active
                ? "font-gs-medium text-gs-text"
                : "text-gs-text-secondary hover:text-gs-text"
            }`}
          >
            {item.topLabel}
          </Link>
        );
      })}
    </Flex>
  );
}
