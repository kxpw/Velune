import { clsx } from "clsx";
import {
  responsiveModifierClasses,
  type Responsive,
} from "../shared/responsive";
import type { BoxSpacing } from "../box";
import type {
  FlexAlign,
  FlexDirection,
  FlexJustify,
  FlexWrap,
} from "./Flex.types";

export type FlexClassesOptions = {
  /** Default: `"row"`. */
  direction?: Responsive<FlexDirection> | undefined;
  align?: Responsive<FlexAlign> | undefined;
  justify?: Responsive<FlexJustify> | undefined;
  gap?: Responsive<BoxSpacing> | undefined;
  wrap?: Responsive<FlexWrap> | undefined;
  inline?: Responsive<boolean> | undefined;
  fullWidth?: Responsive<boolean> | undefined;
};

/** Style recipe for the Flex component. */
export function flexClasses({
  direction = "row",
  align,
  justify,
  gap,
  wrap = false,
  inline = false,
  fullWidth = false,
}: FlexClassesOptions = {}): string {
  return clsx(
    "gs-flex",
    responsiveModifierClasses(direction, "gs-flex-direction", "row"),
    responsiveModifierClasses(align, "gs-flex-align"),
    responsiveModifierClasses(justify, "gs-flex-justify"),
    responsiveModifierClasses(gap, "gs-flex-gap"),
    responsiveModifierClasses(wrap, "gs-flex-wrap", false),
    responsiveModifierClasses(inline, "gs-flex-inline", false),
    responsiveModifierClasses(fullWidth, "gs-flex-full-width", false),
  );
}
