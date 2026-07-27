import type { RefObject } from "react";
import { useEffect } from "react";
import { useLatestRef } from "./use-latest-ref";

type NativeFormControl =
  | HTMLInputElement
  | HTMLSelectElement
  | HTMLTextAreaElement;

/** Subscribe an uncontrolled custom control to its associated form reset. */
export function useNativeFormReset<T extends NativeFormControl>(
  controlRef: RefObject<T | null>,
  {
    enabled,
    form,
    onReset,
  }: {
    enabled: boolean;
    form?: string | undefined;
    onReset: () => void;
  },
) {
  const onResetRef = useLatestRef(onReset);

  useEffect(() => {
    if (!enabled) {
      return;
    }
    const associatedForm = controlRef.current?.form;
    if (!associatedForm) {
      return;
    }
    const handleReset = () => onResetRef.current();
    associatedForm.addEventListener("reset", handleReset);
    return () => associatedForm.removeEventListener("reset", handleReset);
  }, [controlRef, enabled, form, onResetRef]);
}

/** Emit a native change only after React has committed the requested value. */
export function dispatchNativeChangeWhenCommitted<T extends NativeFormControl>(
  control: T | null,
  isCommitted: (control: T) => boolean,
) {
  queueMicrotask(() => {
    if (control?.isConnected && isCommitted(control)) {
      control.dispatchEvent(new Event("change", { bubbles: true }));
    }
  });
}
