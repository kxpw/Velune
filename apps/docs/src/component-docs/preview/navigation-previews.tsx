import { Breadcrumb, Pagination } from "velune/react";
import type { ComponentEntry } from "../component-data";
import { TabsPreview, WizardPreview } from "./demos";

export function getNavigationPreview(entry: ComponentEntry): React.ReactNode | null {
  switch (entry.slug) {
    case "breadcrumb":
      return (
        <Breadcrumb>
          <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
          <Breadcrumb.Item href="/projects">Projects</Breadcrumb.Item>
          <Breadcrumb.Item>Northstar</Breadcrumb.Item>
        </Breadcrumb>
      );
    case "pagination":
      return (
        <Pagination
          page={4}
          total={120}
          pageSize={10}
          onValueChange={() => undefined}
        />
      );
    case "tabs":
      return <TabsPreview />;
    case "wizard":
      return <WizardPreview />;
    default:
      return null;
  }
}
