import { clsx } from "clsx";
import {
  responsiveModifierClasses,
  type Responsive,
} from "../shared/responsive";
import type { BoxDisplay, BoxSpacing } from "./Box.types";

export type BoxClassesOptions = {
  padding?: Responsive<BoxSpacing> | undefined;
  margin?: Responsive<BoxSpacing> | undefined;
  display?: Responsive<BoxDisplay> | undefined;
};

/** Style recipe for the Box component. */
export function boxClasses({
  padding,
  margin,
  display,
}: BoxClassesOptions = {}): string {
  return clsx(
    "gs-box",
    responsiveModifierClasses(padding, "gs-box-padding"),
    responsiveModifierClasses(margin, "gs-box-margin"),
    responsiveModifierClasses(display, "gs-box-display"),
  );
}
