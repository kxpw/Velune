import { createRecipe } from "../shared/recipe";
import { dismissControlClasses } from "../shared/feedback-classes";

/** Classes for the Sheet root overlay host. */
export const drawerClasses = "gs-drawer";

/** Style recipe for the drawer overlay (placement-aware alignment). */
export const drawerOverlayClasses = createRecipe({
  base: "gs-drawer-overlay",
  variants: {
    placement: {
      right: "gs-drawer-overlay-placement-right",
      left: "gs-drawer-overlay-placement-left",
      top: "gs-drawer-overlay-placement-top",
      bottom: "gs-drawer-overlay-placement-bottom",
    },
  },
});

/** Style recipe for the floating drawer panel. */
export const drawerContentClasses = createRecipe({
  base: "gs-drawer-content",
  variants: {
    placement: {
      right: "gs-drawer-content-placement-right",
      left: "gs-drawer-content-placement-left",
      top: "gs-drawer-content-placement-top",
      bottom: "gs-drawer-content-placement-bottom",
    },
  },
});

/** Classes for the Sheet.Header element. */
export const drawerHeaderClasses = "gs-drawer-header";

/** Classes for the header main column. */
export const drawerHeaderMainClasses = "gs-drawer-header-main";

/** Classes for the default close control in the header. */
export const drawerHeaderCloseClasses = "gs-drawer-header-close";

/** Classes for the Sheet.Title element. */
export const drawerTitleClasses = "gs-drawer-title";

/** Classes for the Sheet.Description element. */
export const drawerDescriptionClasses = "gs-drawer-description";

/** Classes for the Sheet.Body element. */
export const drawerBodyClasses = "gs-drawer-body";

/** Classes for the Sheet.Footer element. */
export const drawerFooterClasses = "gs-drawer-footer";

/** Classes for the Sheet.Close button. */
export const drawerCloseClasses = dismissControlClasses(
  "chrome",
  "gs-drawer-close",
);
