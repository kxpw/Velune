import { clsx } from "clsx";
import { groupPressInteractionClasses } from "../shared/interaction-classes";
import { createRecipe } from "../shared/recipe";

/** Classes for the Wizard root. */
export const wizardClasses = "gs-wizard";

/** Classes for the steps indicator list. */
export const wizardStepsClasses = "gs-wizard-steps";

export type WizardStepItemClassesOptions = {
  disabled?: boolean | undefined;
};

/** Style recipe for a step list item. */
export function wizardStepItemClasses({
  disabled = false,
}: WizardStepItemClassesOptions = {}): string {
  return clsx(
    "gs-wizard-step-item",
    disabled && "gs-wizard-step-item-disabled",
  );
}

/** Style recipe for the connector between steps. */
export const wizardConnectorClasses = createRecipe({
  base: "gs-wizard-connector",
  variants: {
    active: {
      true: "gs-wizard-connector-active",
    },
  },
});

/** Classes for the step button. */
export const wizardStepButtonClasses = "gs-wizard-step-button";

/** Style recipe for the step marker circle. */
export const wizardMarkerClasses = createRecipe({
  base: clsx("gs-wizard-marker", groupPressInteractionClasses),
  variants: {
    status: {
      current: "gs-wizard-marker-current",
      done: "gs-wizard-marker-done",
    },
  },
});

/** Classes for the step title/description column. */
export const wizardStepCopyClasses = "gs-wizard-step-copy";

export type WizardStepTitleClassesOptions = {
  current?: boolean | undefined;
};

/** Style recipe for the step title. */
export function wizardStepTitleClasses({
  current = false,
}: WizardStepTitleClassesOptions = {}): string {
  return clsx(
    "gs-wizard-step-title",
    current && "gs-wizard-step-title-current",
  );
}

/** Classes for the step description. */
export const wizardStepDescriptionClasses = "gs-wizard-step-description";

/** Classes for the progress indicator block. */
export const wizardProgressClasses = "gs-wizard-progress";

/** Classes for the progress meta row. */
export const wizardProgressMetaClasses = "gs-wizard-progress-meta";

/** Classes for the progress label. */
export const wizardProgressLabelClasses = "gs-wizard-progress-label";

/** Classes for the progress count. */
export const wizardProgressCountClasses = "gs-wizard-progress-count";

/** Classes for the progress track. */
export const wizardProgressTrackClasses = "gs-wizard-progress-track";

/** Classes for the progress fill. */
export const wizardProgressFillClasses = "gs-wizard-progress-fill";

/** Classes for the panels container. */
export const wizardPanelsClasses = "gs-wizard-panels";

/** Classes for an individual panel. */
export const wizardPanelClasses = "gs-wizard-panel";

/** Classes for Wizard.Step body content. */
export const wizardStepBodyClasses = "gs-wizard-step-body";

/** Classes for Wizard.Navigation. */
export const wizardNavigationClasses = "gs-wizard-navigation";

/** Classes for Wizard.Navigation.Start. */
export const wizardNavigationStartClasses = "gs-wizard-navigation-start";

/** Classes for the trailing navigation actions cluster. */
export const wizardNavigationActionsClasses = "gs-wizard-navigation-actions";

/** Visually hidden status copy used by the Wizard. */
export const wizardVisuallyHiddenClasses = "gs-wizard-visually-hidden";
