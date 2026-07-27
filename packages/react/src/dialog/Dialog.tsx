import type { ForwardedRef, MouseEvent } from "react";
import { forwardRef } from "react";
import { clsx } from "clsx";
import { useComposedRefs } from "../shared/compose-refs";
import {
  createDialogScope,
  handleDialogOverlayClick,
  useDialogController,
  type DialogContextValue,
} from "../shared/dialog";
import {
  createDialogSurface,
  useDialogSurfaceNameWarning,
} from "../shared/dialog-surface";
import { Portal } from "../shared/portal";
import {
  modalBodyClasses,
  modalClasses,
  modalCloseClasses,
  modalContentClasses,
  modalDescriptionClasses,
  modalFooterClasses,
  modalHeaderClasses,
  modalHeaderCloseClasses,
  modalHeaderMainClasses,
  modalOverlayClasses,
  modalTitleClasses,
} from "./Dialog.classes";
import type { DialogContentProps, DialogProps } from "./Dialog.types";

const { Provider: DialogProvider, useDialogScope: useDialogContext } =
  createDialogScope<DialogContextValue>("Dialog");

const {
  Header: DialogHeader,
  Title: DialogTitle,
  Description: DialogDescription,
  Body: DialogBody,
  Footer: DialogFooter,
  Close: DialogClose,
} = createDialogSurface({
  name: "Dialog",
  useContext: useDialogContext,
  classes: {
    header: modalHeaderClasses,
    headerMain: modalHeaderMainClasses,
    headerClose: modalHeaderCloseClasses,
    title: modalTitleClasses,
    description: modalDescriptionClasses,
    body: modalBodyClasses,
    footer: modalFooterClasses,
    close: modalCloseClasses,
  },
});

function DialogImpl(
  {
    open,
    defaultOpen = false,
    onOpenChange,
    size = "md",
    closeOnEsc = true,
    closeOnOverlayClick = true,
    lockScroll = true,
    finalFocusRef,
    initialFocusRef,
    onOpenAutoFocus,
    onCloseAutoFocus,
    onEscapeKeyDown,
    onOverlayClick,
    className,
    style,
    children,
    ...props
  }: DialogProps,
  ref: ForwardedRef<HTMLDivElement>,
) {
  const { context, layer, rootRef } = useDialogController({
    open,
    defaultOpen,
    onOpenChange,
    closeOnEsc,
    lockScroll,
    finalFocusRef,
    initialFocusRef,
    onOpenAutoFocus,
    onCloseAutoFocus,
    onEscapeKeyDown,
    eventPrefix: "velune.modal",
  });

  const composedRootRef = useComposedRefs(rootRef, ref);

  if (!context.open) {
    return null;
  }

  const handleOverlayClick = (event: MouseEvent<HTMLDivElement>) => {
    handleDialogOverlayClick(event, {
      closeOnOverlayClick,
      onOverlayClick,
      setOpen: context.setOpen,
    });
  };

  return (
    <DialogProvider value={context}>
      <Portal>
        <div
          ref={composedRootRef}
          {...props}
          className={clsx(modalClasses, className)}
          data-gs-overlay-branch=""
          data-gs-focus-scope=""
          data-size={size}
          style={{
            ...style,
            zIndex: `calc(var(--z-modal) + ${layer})`,
          }}
        >
          <div
            className={modalOverlayClasses}
            data-close-on-click={closeOnOverlayClick ? "true" : undefined}
            onClick={handleOverlayClick}
          >
            {children}
          </div>
        </div>
      </Portal>
    </DialogProvider>
  );
}

const DialogRoot = forwardRef(DialogImpl);
DialogRoot.displayName = "Dialog";

function DialogContentImpl(
  {
    className,
    children,
    role = "dialog",
    "aria-labelledby": ariaLabelledBy,
    "aria-describedby": ariaDescribedBy,
    onClick,
    ...props
  }: DialogContentProps,
  ref: ForwardedRef<HTMLDivElement>,
) {
  const { titleId, descriptionId, contentRef, hasTitle, hasDescription } =
    useDialogContext("Dialog.Content");

  const composedRef = useComposedRefs(contentRef, ref);

  useDialogSurfaceNameWarning(
    "Dialog",
    hasTitle || Boolean(ariaLabelledBy) || Boolean(props["aria-label"]),
  );

  return (
    <div
      {...props}
      ref={composedRef}
      role={role}
      aria-modal="true"
      aria-labelledby={hasTitle ? titleId : ariaLabelledBy}
      aria-describedby={hasDescription ? descriptionId : ariaDescribedBy}
      className={clsx(modalContentClasses, className)}
      tabIndex={-1}
      onClick={(event) => {
        onClick?.(event);
        event.stopPropagation();
      }}
    >
      {children}
    </div>
  );
}

const DialogContent = forwardRef(DialogContentImpl);
DialogContent.displayName = "Dialog.Content";

export const Dialog = Object.assign(DialogRoot, {
  Content: DialogContent,
  Header: DialogHeader,
  Title: DialogTitle,
  Description: DialogDescription,
  Body: DialogBody,
  Footer: DialogFooter,
  Close: DialogClose,
});
