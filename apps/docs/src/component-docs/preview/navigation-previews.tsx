import { Breadcrumb, Link, Pagination, Stack } from "velune/react";
import type { ComponentEntry } from "../component-data";
import { TabsPreview, WizardPreview } from "./demos";

export function getNavigationPreview(entry: ComponentEntry): React.ReactNode | null {
  switch (entry.slug) {
    case "link":
      return (
        <Stack gap="3">
          <Link href="/docs/getting-started">Get started</Link>
          <Link href="/components" variant="muted" underline="always">
            Browse components
          </Link>
          <Link href="https://github.com/kxpw/Velune" external>
            View on GitHub
          </Link>
        </Stack>
      );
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
