import { clsx } from "clsx";
import {
  responsiveModifierClasses,
  type Responsive,
} from "../shared/responsive";
import type { ContainerSize } from "./Container.types";

export const sizeClasses: Record<ContainerSize, string> = {
  xs: "gs-container-size-xs",
  sm: "gs-container-size-sm",
  md: "gs-container-size-md",
  lg: "gs-container-size-lg",
  xl: "gs-container-size-xl",
};

export type ContainerClassesOptions = {
  /** Default: `"lg"`. */
  size?: Responsive<ContainerSize>;
};

/** Style recipe for the Container component. */
export function containerClasses({
  size = "lg",
}: ContainerClassesOptions = {}): string {
  return clsx(
    "gs-container",
    responsiveModifierClasses(size, "gs-container-size", "lg"),
  );
}
