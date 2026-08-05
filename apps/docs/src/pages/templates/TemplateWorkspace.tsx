import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { LayoutTemplate, LockKeyhole } from "lucide-react";
import { Box, Flex, Select, Text } from "velune/react";
import {
  siteNavLinkActiveClassName,
  siteNavLinkClassName,
  siteWorkspaceClassName,
  siteWorkspaceContentClassName,
  SiteSidebar,
} from "../../layout/site-sidebar";

type TemplateRoute = "/templates" | "/templates/sidebar";

function TemplateNavigation() {
  const navigate = useNavigate();
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });
  const value: TemplateRoute =
    pathname === "/templates/sidebar" ? "/templates/sidebar" : "/templates";

  return (
    <SiteSidebar
      aria-label="Template library"
      mobile={
        <Select
          value={value}
          aria-label="Browse templates"
          fullWidth
          onValueChange={(to) => {
            void navigate({ to: to as TemplateRoute });
          }}
        >
          <Select.Trigger placeholder="Browse templates" />
          <Select.Content>
            <Select.Item value="/templates">Login</Select.Item>
            <Select.Item value="/templates/sidebar">Sidebar</Select.Item>
          </Select.Content>
        </Select>
      }
    >
      <Flex align="center" gap="3" className="px-gs-2.5 pb-gs-5">
        <Box className="grid size-gs-8 flex-none place-items-center text-gs-text-accent">
          <LayoutTemplate size={16} aria-hidden="true" />
        </Box>
        <Box className="min-w-gs-0">
          <Text as="p" size="sm" weight="medium">
            Templates
          </Text>
          <Text as="p" size="xs" tone="muted">
            Product patterns
          </Text>
        </Box>
      </Flex>
      <Box display="grid" className="gap-gs-0.5">
        <Link
          to="/templates"
          activeOptions={{ exact: true }}
          className={siteNavLinkClassName}
          activeProps={{ className: siteNavLinkActiveClassName }}
        >
          <LockKeyhole size={15} />
          Login
        </Link>
        <Link
          to="/templates/sidebar"
          className={siteNavLinkClassName}
          activeProps={{ className: siteNavLinkActiveClassName }}
        >
          <LayoutTemplate size={15} />
          Sidebar
        </Link>
      </Box>
    </SiteSidebar>
  );
}

export function TemplateWorkspace({ children }: { children: React.ReactNode }) {
  return (
    <Box className={siteWorkspaceClassName}>
      <TemplateNavigation />
      <Box className={siteWorkspaceContentClassName}>{children}</Box>
    </Box>
  );
}
