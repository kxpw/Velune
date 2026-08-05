import { dismissControlClasses } from "../shared/feedback-classes";

/** Classes for the Dialog root overlay host. */
export const modalClasses = "gs-modal";

/** Classes for the modal overlay backdrop. */
export const modalOverlayClasses = "gs-modal-overlay";

/** Classes for the Dialog.Content panel. */
export const modalContentClasses = "gs-modal-content";

/** Classes for the Dialog.Header element. */
export const modalHeaderClasses = "gs-modal-header";

/** Classes for the header main column. */
export const modalHeaderMainClasses = "gs-modal-header-main";

/** Classes for the default close control in the header. */
export const modalHeaderCloseClasses = "gs-modal-header-close";

/** Classes for the Dialog.Title element. */
export const modalTitleClasses = "gs-modal-title";

/** Classes for the Dialog.Description element. */
export const modalDescriptionClasses = "gs-modal-description";

/** Classes for the Dialog.Body element. */
export const modalBodyClasses = "gs-modal-body";

/** Classes for the Dialog.Footer element. */
export const modalFooterClasses = "gs-modal-footer";

/** Classes for the Dialog.Close button. */
export const modalCloseClasses = dismissControlClasses(
  "chrome",
  "gs-modal-close",
);
