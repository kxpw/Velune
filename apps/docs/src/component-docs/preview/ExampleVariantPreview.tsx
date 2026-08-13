import { type ReactNode } from "react";
import type { ComponentCategory, ComponentEntry } from "../component-data";
import { getFoundationsExampleVariant } from "./variants/foundations";
import { getInputsExampleVariant } from "./variants/inputs";
import { getNavigationExampleVariant } from "./variants/navigation";
import { getFeedbackExampleVariant } from "./variants/feedback";
import { getOverlaysExampleVariant } from "./variants/overlays";
import { getDataDisplayExampleVariant } from "./variants/data-display";
import { getLayoutExampleVariant } from "./variants/layout";

const variantsByCategory: Record<
  ComponentCategory,
  (props: { entry: ComponentEntry; exampleId: string }) => ReactNode | null
> = {
  Foundations: getFoundationsExampleVariant,
  Inputs: getInputsExampleVariant,
  Navigation: getNavigationExampleVariant,
  Feedback: getFeedbackExampleVariant,
  Overlays: getOverlaysExampleVariant,
  "Data display": getDataDisplayExampleVariant,
  Layout: getLayoutExampleVariant,
};

export function ExampleVariantPreview({
  entry,
  exampleId,
  fallback = null,
}: {
  entry: ComponentEntry;
  exampleId: string;
  fallback?: ReactNode;
}): ReactNode | null {
  const preview = variantsByCategory[entry.category]({ entry, exampleId });
  return preview !== null ? preview : fallback;
}
