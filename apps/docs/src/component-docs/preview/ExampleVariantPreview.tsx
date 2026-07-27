import { type ReactNode } from "react";
import type { ComponentCategory, ComponentEntry } from "../component-data";
import { FoundationsExampleVariants } from "./variants/foundations";
import { InputsExampleVariants } from "./variants/inputs";
import { NavigationExampleVariants } from "./variants/navigation";
import { FeedbackExampleVariants } from "./variants/feedback";
import { OverlaysExampleVariants } from "./variants/overlays";
import { DataDisplayExampleVariants } from "./variants/data-display";
import { LayoutExampleVariants } from "./variants/layout";

const variantsByCategory: Record<
  ComponentCategory,
  (props: { entry: ComponentEntry; exampleId: string }) => ReactNode | null
> = {
  Foundations: FoundationsExampleVariants,
  Inputs: InputsExampleVariants,
  Navigation: NavigationExampleVariants,
  Feedback: FeedbackExampleVariants,
  Overlays: OverlaysExampleVariants,
  "Data display": DataDisplayExampleVariants,
  Layout: LayoutExampleVariants,
};

/**
 * Renders the live preview for a documented example. Called as a plain
 * function (not JSX) so a null result can fall back to an error message;
 * the variant switches therefore stay hook-free and delegate stateful
 * previews to the helper components in demos.tsx.
 */
export function ExampleVariantPreview({
  entry,
  exampleId,
}: {
  entry: ComponentEntry;
  exampleId: string;
}): ReactNode | null {
  return variantsByCategory[entry.category]({ entry, exampleId });
}
