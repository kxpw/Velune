import type { ForwardedRef, MouseEvent } from "react";
import { forwardRef, useMemo } from "react";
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
  drawerBodyClasses,
  drawerClasses,
  drawerCloseClasses,
  drawerContentClasses,
  drawerDescriptionClasses,
  drawerFooterClasses,
  drawerHeaderClasses,
  drawerHeaderCloseClasses,
  drawerHeaderMainClasses,
  drawerOverlayClasses,
  drawerTitleClasses,
} from "./Sheet.classes";
import type { SheetContentProps, SheetProps } from "./Sheet.types";

type SheetContextValue = DialogContextValue & {
  placement: SheetProps["placement"];
};

const { Provider: SheetProvider, useDialogScope: useSheetContext } =
  createDialogScope<SheetContextValue>("Sheet");

const {
  Header: SheetHeader,
  Title: SheetTitle,
  Description: SheetDescription,
  Body: SheetBody,
  Footer: SheetFooter,
  Close: SheetClose,
} = createDialogSurface({
  name: "Sheet",
  useContext: useSheetContext,
  classes: {
    header: drawerHeaderClasses,
    headerMain: drawerHeaderMainClasses,
    headerClose: drawerHeaderCloseClasses,
    title: drawerTitleClasses,
    description: drawerDescriptionClasses,
    body: drawerBodyClasses,
    footer: drawerFooterClasses,
    close: drawerCloseClasses,
  },
});

function SheetImpl(
  {
    open,
    defaultOpen = false,
    onOpenChange,
    placement = "right",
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
  }: SheetProps,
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
    eventPrefix: "velune.drawer",
  });

  const composedRootRef = useComposedRefs(rootRef, ref);
  const ctx = useMemo<SheetContextValue>(
    () => ({ ...context, placement }),
    [context, placement],
  );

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
    <SheetProvider value={ctx}>
      <Portal>
        <div
          ref={composedRootRef}
          {...props}
          className={clsx(drawerClasses, className)}
          data-gs-overlay-branch=""
          data-gs-focus-scope=""
          data-placement={placement}
          data-size={size}
          style={{
            ...style,
            zIndex: `calc(var(--z-modal) + ${layer})`,
          }}
        >
          <div
            className={drawerOverlayClasses({ placement })}
            onClick={handleOverlayClick}
          >
            {children}
          </div>
        </div>
      </Portal>
    </SheetProvider>
  );
}

const SheetRoot = forwardRef(SheetImpl);
SheetRoot.displayName = "Sheet";

function SheetContentImpl(
  {
    className,
    children,
    role = "dialog",
    "aria-labelledby": ariaLabelledBy,
    "aria-describedby": ariaDescribedBy,
    onClick,
    ...props
  }: SheetContentProps,
  ref: ForwardedRef<HTMLDivElement>,
) {
  const {
    titleId,
    descriptionId,
    contentRef,
    placement,
    hasTitle,
    hasDescription,
  } = useSheetContext("Sheet.Content");

  const composedRef = useComposedRefs(contentRef, ref);

  useDialogSurfaceNameWarning(
    "Sheet",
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
      className={clsx(drawerContentClasses({ placement }), className)}
      data-placement={placement}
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

const SheetContent = forwardRef(SheetContentImpl);
SheetContent.displayName = "Sheet.Content";

export const Sheet = Object.assign(SheetRoot, {
  Content: SheetContent,
  Header: SheetHeader,
  Title: SheetTitle,
  Description: SheetDescription,
  Body: SheetBody,
  Footer: SheetFooter,
  Close: SheetClose,
});
