import { createRecipe } from "../shared/recipe";

/** Style recipe for the Avatar root (and group overflow indicator). */
export const avatarClasses = createRecipe({
  base: "gs-avatar",
  variants: {
    size: {
      xs: "gs-avatar-size-xs",
      sm: "gs-avatar-size-sm",
      md: "gs-avatar-size-md",
      lg: "gs-avatar-size-lg",
      xl: "gs-avatar-size-xl",
    },
    shape: {
      circle: "gs-avatar-shape-circle",
      square: "gs-avatar-shape-square",
    },
  },
  defaultVariants: {
    size: "md",
    shape: "circle",
  },
});

/** Class for the Avatar fallback (initials, icon, custom content). */
export const avatarFallbackClasses = "gs-avatar-fallback";

/** Class for the Avatar image element. */
export const avatarImageClasses = "gs-avatar-image";

/** Class for the default icon fallback wrapper. */
export const avatarIconClasses = "gs-avatar-icon";

/** Class for the Avatar.Group container. */
export const avatarGroupClasses = "gs-avatar-group";

/** Class applied to each visible Avatar inside a group. */
export const avatarGroupItemClasses = "gs-avatar-group-item";

/** Extra classes for the group overflow indicator. */
export const avatarOverflowClasses = "gs-avatar-group-item gs-avatar-overflow";

/** Overlap modifier applied to group items after the first. */
export const avatarGroupOverlapClasses = "gs-avatar-group-item-overlap";
