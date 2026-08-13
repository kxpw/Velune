import type { AnchorHTMLAttributes } from "react";

export type LinkVariant = "default" | "muted" | "accent";

export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Visual variant. Defaults to `default`. */
  variant?: LinkVariant;
  /** Render as external link (adds icon and target="_blank"). */
  external?: boolean;
  /** Underline style. Defaults to `hover` (underline on hover only). */
  underline?: "always" | "hover" | "none";
}
