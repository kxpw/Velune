import { clsx } from "clsx";
import {
  responsiveModifierClasses,
  type Responsive,
} from "../shared/responsive";
import type { BoxSpacing } from "../box";
import type { FlexAlign } from "../flex";
import type { GridColumns, GridJustify } from "./Grid.types";

export type GridClassesOptions = {
  /** Default: `12`. */
  columns?: Responsive<GridColumns> | undefined;
  /** Default: `"4"`. */
  gap?: Responsive<BoxSpacing> | undefined;
  /** Accordion to a single column below the md breakpoint. Default: `true`. */
  responsive?: boolean | undefined;
  align?: Responsive<FlexAlign> | undefined;
  justify?: Responsive<GridJustify> | undefined;
  /** Default: `true`. */
  fullWidth?: Responsive<boolean> | undefined;
};

/** Style recipe for the Grid component. */
export function gridClasses({
  columns = 12,
  gap = "4",
  responsive = true,
  align,
  justify,
  fullWidth = true,
}: GridClassesOptions = {}): string {
  return clsx(
    "gs-grid",
    responsiveModifierClasses(columns, "gs-grid-columns", 12),
    responsive && typeof columns !== "object" && "gs-grid-responsive-collapse",
    responsiveModifierClasses(gap, "gs-grid-gap", "4"),
    responsiveModifierClasses(align, "gs-grid-align"),
    responsiveModifierClasses(justify, "gs-grid-justify"),
    responsiveModifierClasses(fullWidth, "gs-grid-full-width", true),
  );
}
