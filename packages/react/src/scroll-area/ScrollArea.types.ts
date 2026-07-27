import type { HTMLAttributes, ReactNode } from "react";

export type ScrollAreaOrientation = "vertical" | "horizontal" | "both";

export interface ScrollAreaProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  /** Scroll axes. Default: `"vertical"`. */
  orientation?: ScrollAreaOrientation;
  /** Max height for the scrollport. Numbers are pixels. */
  maxHeight?: number | string;
  /**
   * Accessible name for the scrollport. Required for the default keyboard
   * tab stop (`tabIndex={0}` + `role="region"`). Prefer this or
   * `aria-labelledby` whenever the region should be reachable by Tab.
   */
  "aria-label"?: string;
  /** Element id(s) that label the scrollport. Alternative to `aria-label`. */
  "aria-labelledby"?: string;
}
