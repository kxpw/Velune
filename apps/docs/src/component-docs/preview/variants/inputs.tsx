import type { ReactNode } from "react";
import type { ComponentEntry } from "../../component-data";
import { getCompositeInputVariant } from "./composite-inputs";
import { getInputFieldVariant } from "./input-fields";
import { getSelectionInputVariant } from "./selection-inputs";

export function getInputsExampleVariant({
  entry,
  exampleId,
}: {
  entry: ComponentEntry;
  exampleId: string;
}): ReactNode | null {
  switch (entry.slug) {
    case "button":
    case "input":
    case "text-area":
      return getInputFieldVariant(entry.slug, exampleId);
    case "checkbox":
    case "combobox":
    case "radio":
    case "select":
    case "slider":
    case "switch":
      return getSelectionInputVariant(entry.slug, exampleId);
    case "date-picker":
    case "date-range-picker":
    case "dropdown-menu":
    case "form":
      return getCompositeInputVariant(entry.slug, exampleId);
    default:
      return null;
  }
}
