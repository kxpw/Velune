import { clsx } from "clsx";
import { createRecipe } from "../shared/recipe";

/** Provider shell that owns sidebar CSS variables and layout context. */
export const sidebarProviderClasses = "gs-sidebar-provider";

/** Desktop gap spacer that reserves layout width for the fixed rail. */
export const sidebarGapClasses = createRecipe({
  base: "gs-sidebar-gap",
  variants: {
    side: {
      left: "gs-sidebar-gap-side-left",
      right: "gs-sidebar-gap-side-right",
    },
  },
});

/** Fixed desktop rail container. */
export const sidebarContainerClasses = createRecipe({
  base: "gs-sidebar-container",
  variants: {
    side: {
      left: "gs-sidebar-container-side-left",
      right: "gs-sidebar-container-side-right",
    },
  },
});

/** Inner panel surface. */
export const sidebarPanelClasses = createRecipe({
  base: "gs-sidebar",
  variants: {
    side: {
      left: "gs-sidebar-side-left",
      right: "gs-sidebar-side-right",
    },
    width: {
      /** Fills the absolutely positioned desktop container. */
      fill: "gs-sidebar-width-fill",
      /** Static rail when `collapsible="none"`. */
      rail: "gs-sidebar-width-rail",
    },
  },
  defaultVariants: {
    width: "fill",
  },
});

/** Mobile drawer panel fill. */
export const sidebarMobilePanelClasses = "gs-sidebar gs-sidebar-mobile";

/** Sheet surface used by the mobile sidebar drawer. */
export const sidebarSheetContentClasses = "gs-sidebar-sheet-content";

export const sidebarHeaderClasses = createRecipe({
  base: "gs-sidebar-header",
  variants: {
    iconCollapsed: {
      true: "gs-sidebar-header-icon-collapsed",
      false: "",
    },
  },
});

export const sidebarFooterClasses = createRecipe({
  base: "gs-sidebar-footer",
  variants: {
    iconCollapsed: {
      true: "gs-sidebar-footer-icon-collapsed",
      false: "",
    },
  },
});

export const sidebarContentClasses = createRecipe({
  base: "gs-sidebar-content",
  variants: {
    iconCollapsed: {
      true: "gs-sidebar-content-icon-collapsed",
      false: "",
    },
  },
});

export const sidebarGroupClasses = createRecipe({
  base: "gs-sidebar-group",
  variants: {
    iconCollapsed: {
      true: "gs-sidebar-group-icon-collapsed",
      false: "",
    },
  },
});

export const sidebarGroupLabelClasses = createRecipe({
  base: "gs-sidebar-group-label",
  variants: {
    iconCollapsed: {
      true: "gs-sidebar-group-label-icon-collapsed",
      false: "",
    },
  },
});

export const sidebarGroupActionClasses = createRecipe({
  base: "gs-sidebar-group-action",
  variants: {
    iconCollapsed: {
      true: "gs-sidebar-group-action-icon-collapsed",
      false: "",
    },
  },
});

export const sidebarGroupContentClasses = createRecipe({
  base: "gs-sidebar-group-content",
  variants: {
    iconCollapsed: {
      true: "gs-sidebar-group-content-icon-collapsed",
      false: "",
    },
  },
});

export const sidebarMenuClasses = createRecipe({
  base: "gs-sidebar-menu",
  variants: {
    iconCollapsed: {
      true: "gs-sidebar-menu-icon-collapsed",
      false: "",
    },
  },
});

export const sidebarMenuItemClasses = createRecipe({
  base: "gs-sidebar-menu-item",
  variants: {
    iconCollapsed: {
      true: "gs-sidebar-menu-item-icon-collapsed",
      false: "",
    },
  },
});

export const sidebarMenuButtonClasses = createRecipe({
  base: "gs-sidebar-menu-button",
  variants: {
    iconCollapsed: {
      true: "gs-sidebar-menu-button-icon-collapsed",
      false: "gs-sidebar-menu-button-expanded",
    },
  },
});

export const sidebarMenuActionClasses = createRecipe({
  base: "gs-sidebar-menu-action",
  variants: {
    iconCollapsed: {
      true: "gs-sidebar-menu-action-icon-collapsed",
      false: "",
    },
    showOnHover: {
      true: "gs-sidebar-menu-action-show-on-hover",
      false: "",
    },
  },
});

export const sidebarMenuBadgeClasses = createRecipe({
  base: "gs-sidebar-menu-badge",
  variants: {
    iconCollapsed: {
      true: "gs-sidebar-menu-badge-icon-collapsed",
      false: "",
    },
  },
});

export const sidebarMenuSubClasses = createRecipe({
  base: "gs-sidebar-menu-sub",
  variants: {
    iconCollapsed: {
      true: "gs-sidebar-menu-sub-icon-collapsed",
      false: "",
    },
  },
});

/** Animated shell around a collapsible `Sidebar.MenuSub`. */
export function sidebarMenuSubShellClasses(open: boolean): string {
  return clsx(
    "gs-sidebar-menu-sub-shell",
    open
      ? "gs-sidebar-menu-sub-shell-open"
      : "gs-sidebar-menu-sub-shell-closed",
  );
}

export const sidebarMenuSubShellInnerClasses =
  "gs-sidebar-menu-sub-shell-inner";

export const sidebarMenuButtonChevronClasses = createRecipe({
  base: "gs-sidebar-menu-button-chevron",
  variants: {
    open: {
      true: "gs-sidebar-menu-button-chevron-open",
      false: "",
    },
    iconCollapsed: {
      true: "gs-sidebar-menu-button-chevron-icon-collapsed",
      false: "",
    },
  },
});

export const sidebarMenuSubItemClasses = "gs-sidebar-menu-sub-item";

export const sidebarMenuSubButtonClasses = createRecipe({
  base: "gs-sidebar-menu-sub-button",
});

export const sidebarTriggerClasses = "gs-sidebar-trigger";
