import { lazy, Suspense } from "react";
import {
  createRootRoute,
  createRoute,
  createRouter,
  lazyRouteComponent,
  redirect,
} from "@tanstack/react-router";
import { loadComponentDetail } from "./component-docs/component-detail-loader";
import { AppShell } from "./layout/AppShell";
import { RouteLoading } from "./layout/RouteLoading";
import {
  ComponentCatalogRouteView,
  ComponentDetailRouteView,
} from "./pages/components/ComponentRouteViews";
import { RouteEmptyState } from "./shared/RouteEmptyState";

const LazyHomePage = lazy(() =>
  import("./pages/home/HomePage").then(({ HomePage }) => ({
    default: HomePage,
  })),
);

const rootRoute = createRootRoute({
  component: AppShell,
  notFoundComponent: () => (
    <RouteEmptyState
      title="Page not found"
      description="The page may have moved or no longer exists."
    />
  ),
});

function ComponentDetailPage() {
  return <ComponentDetailRouteView detail={componentRoute.useLoaderData()} />;
}

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => (
    <Suspense fallback={<RouteLoading label="Loading overview" />}>
      <LazyHomePage />
    </Suspense>
  ),
});
const componentsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/components",
  component: ComponentCatalogRouteView,
});
const componentRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/components/$slug",
  loader: ({ params }) => loadComponentDetail(params.slug),
  component: ComponentDetailPage,
});
const templatesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/templates",
  component: lazyRouteComponent(
    () => import("./pages/templates/TemplatesPages"),
    "TemplatesPage",
  ),
});
const sidebarTemplateRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/templates/sidebar",
  component: lazyRouteComponent(
    () => import("./pages/templates/TemplatesPages"),
    "SidebarTemplatePage",
  ),
});
const guidesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/guides",
  beforeLoad: () => {
    throw redirect({ to: "/docs/quick-start" });
  },
});
const loadDocsPages = () => import("./pages/docs");
const docsIndexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/docs",
  component: lazyRouteComponent(loadDocsPages, "GettingStartedPage"),
});
const gettingStartedRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/docs/getting-started",
  component: lazyRouteComponent(loadDocsPages, "GettingStartedPage"),
});
const quickStartRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/docs/quick-start",
  component: lazyRouteComponent(loadDocsPages, "QuickStartPage"),
});
const colorsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/docs/colors",
  component: lazyRouteComponent(loadDocsPages, "ColorsPage"),
});
const agentSkillsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/docs/agent-skills",
  component: lazyRouteComponent(loadDocsPages, "AgentSkillsPage"),
});
const themeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/docs/theme",
  component: lazyRouteComponent(loadDocsPages, "ThemePage"),
});
const themePlaygroundRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/themes",
  component: lazyRouteComponent(
    () => import("./pages/theme-playground/ThemePlaygroundPage"),
    "ThemePlaygroundPage",
  ),
});

export const router = createRouter({
  routeTree: rootRoute.addChildren([
    homeRoute,
    componentsRoute,
    componentRoute,
    templatesRoute,
    sidebarTemplateRoute,
    guidesRoute,
    docsIndexRoute,
    gettingStartedRoute,
    quickStartRoute,
    colorsRoute,
    themeRoute,
    themePlaygroundRoute,
    agentSkillsRoute,
  ]),
  defaultPreload: "intent",
  defaultPendingComponent: RouteLoading,
  scrollRestoration: true,
});
