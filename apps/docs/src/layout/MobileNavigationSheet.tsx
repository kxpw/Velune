import { Suspense, type ReactNode } from "react";
import { Flex, Sheet } from "velune/react";
import { RouteLoading } from "./RouteLoading";
import { SiteBrand } from "./SiteBrand";

type MobileNavigationSheetProps = {
  children: ReactNode;
  onNavigate: () => void;
  onOpenChange: (open: boolean) => void;
  open: boolean;
};

export function MobileNavigationSheet({
  children,
  onNavigate,
  onOpenChange,
  open,
}: MobileNavigationSheetProps) {
  return (
    <Sheet
      open={open}
      onOpenChange={onOpenChange}
      placement="left"
      size="sm"
    >
      <Sheet.Content
        className="w-[min(84vw,var(--drawer-size-sm))] bg-gs-surface-raised lg:hidden"
        aria-label="Navigation"
      >
        <Flex align="center" justify="between" className="px-gs-5 py-gs-5">
          <SiteBrand onNavigate={onNavigate} />
          <Sheet.Close aria-label="Close navigation" />
        </Flex>
        <Suspense fallback={<RouteLoading label="Loading navigation" />}>
          {children}
        </Suspense>
      </Sheet.Content>
    </Sheet>
  );
}
