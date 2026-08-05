import { clsx } from "clsx";
import {
  responsiveModifierClasses,
  type Responsive,
} from "../shared/responsive";
import type { BoxSpacing } from "../box";
import type { FlexAlign, FlexJustify } from "../flex";

export type StackClassesOptions = {
  /** Default: `"4"`. */
  gap?: Responsive<BoxSpacing> | undefined;
  align?: Responsive<FlexAlign> | undefined;
  justify?: Responsive<FlexJustify> | undefined;
  reverse?: Responsive<boolean> | undefined;
  fullWidth?: Responsive<boolean> | undefined;
};

/** Style recipe for the Stack component. */
export function stackClasses({
  gap = "4",
  align,
  justify,
  reverse = false,
  fullWidth = false,
}: StackClassesOptions = {}): string {
  return clsx(
    "gs-stack",
    responsiveModifierClasses(gap, "gs-stack-gap", "4"),
    responsiveModifierClasses(align, "gs-stack-align"),
    responsiveModifierClasses(justify, "gs-stack-justify"),
    responsiveModifierClasses(reverse, "gs-stack-reverse", false),
    responsiveModifierClasses(fullWidth, "gs-stack-full-width", false),
  );
}
