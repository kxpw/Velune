import { useCallback, useEffect, useRef } from "react";
import { useLatestRef } from "./use-latest-ref";

export function useFocusOnClose(
  open: boolean,
  getFocusTarget: () => HTMLElement | null,
): (restoreFocus?: boolean) => void {
  const wasOpenRef = useRef(open);
  const restoreFocusRef = useRef(false);
  const openRef = useLatestRef(open);
  const getFocusTargetRef = useLatestRef(getFocusTarget);

  useEffect(() => {
    const wasOpen = wasOpenRef.current;
    wasOpenRef.current = open;
    if (!wasOpen || open) return;

    const shouldRestore = restoreFocusRef.current;
    restoreFocusRef.current = false;
    if (!shouldRestore) return;

    const frame = requestAnimationFrame(() =>
      getFocusTargetRef.current()?.focus(),
    );
    return () => cancelAnimationFrame(frame);
  }, [getFocusTargetRef, open]);

  return useCallback(
    (restoreFocus = true) => {
      restoreFocusRef.current = restoreFocus;
      requestAnimationFrame(() => {
        if (openRef.current) restoreFocusRef.current = false;
      });
    },
    [openRef],
  );
}
