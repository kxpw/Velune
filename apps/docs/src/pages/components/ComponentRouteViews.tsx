import { lazy, Suspense, type ReactNode } from "react";
import type { ComponentDetailData } from "../../component-docs/component-detail-loader";
import { RouteLoading } from "../../layout/RouteLoading";
import { RouteEmptyState } from "../../shared/RouteEmptyState";

const ComponentDetailContent = lazy(() =>
  import("../../component-docs/ComponentDetailContent").then((module) => ({
    default: module.ComponentDetailContent,
  })),
);

const ComponentCatalogContent = lazy(() =>
  import("../../component-docs/ComponentCatalogContent").then((module) => ({
    default: module.ComponentCatalogContent,
  })),
);

const ComponentWorkspace = lazy(() =>
  import("./ComponentChrome").then((module) => ({
    default: module.ComponentWorkspace,
  })),
);

function Workspace({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<RouteLoading label="Loading component workspace" />}>
      <ComponentWorkspace>{children}</ComponentWorkspace>
    </Suspense>
  );
}

export function ComponentCatalogRouteView() {
  return (
    <Workspace>
      <Suspense fallback={<RouteLoading label="Loading component catalog" />}>
        <ComponentCatalogContent />
      </Suspense>
    </Workspace>
  );
}

export function ComponentDetailRouteView({
  detail,
}: {
  detail: ComponentDetailData | null;
}) {
  if (!detail) {
    return (
      <RouteEmptyState
        title="Component not found"
        description="This component is not registered in the current release."
      />
    );
  }

  return (
    <Workspace>
      <Suspense fallback={<RouteLoading label="Loading component detail" />}>
        <ComponentDetailContent
          entry={detail.entry}
          code={detail.code}
          examples={detail.examples}
          apiReference={detail.apiReference}
        />
      </Suspense>
    </Workspace>
  );
}
