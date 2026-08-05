import { clsx } from "clsx";
import type { TabsOrientation, TabsVariant } from "./Tabs.types";

/** Style recipe for the Tabs root element. */
export function tabsClasses(orientation: TabsOrientation): string {
  return clsx("gs-tabs", `gs-tabs-orientation-${orientation}`);
}

export type TabsListClassesOptions = {
  variant?: TabsVariant;
  fullWidth?: boolean;
  orientation?: TabsOrientation;
};

/** Style recipe for the Tabs.List container. */
export function tabsListClasses({
  variant = "underline",
  fullWidth = false,
  orientation = "horizontal",
}: TabsListClassesOptions = {}): string {
  return clsx(
    "gs-tabs-list",
    `gs-tabs-list-variant-${variant}`,
    `gs-tabs-list-orientation-${orientation}`,
    fullWidth && "gs-tabs-list-full-width",
  );
}

export type TabsTriggerClassesOptions = {
  variant?: TabsVariant | undefined;
  selected?: boolean | undefined;
  disabled?: boolean | undefined;
};

/** Style recipe for a Tabs.Trigger button. */
export function tabsTriggerClasses({
  variant = "underline",
  selected = false,
  disabled = false,
}: TabsTriggerClassesOptions = {}): string {
  return clsx(
    "gs-tabs-trigger",
    `gs-tabs-trigger-variant-${variant}`,
    selected && "gs-tabs-trigger-selected",
    disabled && "gs-tabs-trigger-disabled",
  );
}

export type TabsTriggerLabelClassesOptions = {
  variant?: TabsVariant | undefined;
  selected?: boolean | undefined;
};

/** Style recipe for the trigger label with the underline indicator. */
export function tabsTriggerLabelClasses({
  variant = "underline",
  selected = false,
}: TabsTriggerLabelClassesOptions = {}): string {
  return clsx(
    "gs-tabs-trigger-label",
    `gs-tabs-trigger-label-variant-${variant}`,
    selected && "gs-tabs-trigger-label-selected",
  );
}

/** Style recipe for a Tabs.Content element. */
export function tabsContentClasses(orientation: TabsOrientation): string {
  return clsx("gs-tabs-panel", `gs-tabs-panel-orientation-${orientation}`);
}
