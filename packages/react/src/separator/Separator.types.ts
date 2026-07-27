import type { HTMLAttributes, ReactNode } from "react";

export type SeparatorOrientation = "horizontal" | "vertical";
export type SeparatorAlign = "start" | "center" | "end";
export type SeparatorVariant = "default" | "muted" | "subtle";

export interface SeparatorProps extends HTMLAttributes<HTMLDivElement> {
  orientation?: SeparatorOrientation;
  /** Label alignment when children are provided. Default: `center`. */
  align?: SeparatorAlign;
  /** Visual strength of the rule. Default: `default`. */
  variant?: SeparatorVariant;
  /** Use a dashed rule. */
  dashed?: boolean;
  children?: ReactNode;
}
